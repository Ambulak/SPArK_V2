#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Minimalní mDNS odpověd (responder) — jen standardní knihovna.

Díky němu mohou ostatní zařízení v síti místo IP adresy napsat
    http://spark.local:8000

Princip: prohlížeče (Windows 10/11, Mac, iPhone) se na jména *.local
ptají do multicast skupiny 224.0.0.251:5353; my na dotazy pro naše
jméno odpovídáme. Nemění se nic ve Windows ani v síti — je to jen
jeden další naslouchající socket. Když by to z nějakého důvodu
nefungovalo, hra zůstává dostupná přes IP adresu.
"""

import socket
import struct

MDNS_GROUP = "224.0.0.251"
MDNS_PORT = 5353
MD_CLS = 0x8001  # IN + multicast bit
TTL = 120

TYPE_A, TYPE_PTR, TYPE_TXT, TYPE_SRV, TYPE_ANY = 1, 12, 16, 33, 255


def _encode_name(name):
    """'spark.local.' -> b'\\x05spark\\x06local\\x00'"""
    out = b""
    for p in name.rstrip(".").split("."):
        pb = p.encode("ascii")
        out += bytes([len(pb)]) + pb
    return out + b"\x00"


def _decode_name(data, off):
    """Decoduje DNS jmeno z dotazu. Vraci (name, novy_off) nebo (None, None)."""
    parts = []
    for _ in range(32):
        if off >= len(data):
            return None, None
        ln = data[off]
        if ln & 0xC0 or ln > 63:
            return None, None
        if ln == 0:
            return ".".join(parts) + ".", off + 1
        off += 1
        if off + ln > len(data):
            return None, None
        parts.append(data[off:off + ln].decode("ascii", "ignore"))
        off += ln
    return None, None


def _parse_query(data):
    """Vrati seznam (qname, qtype) nebo None, pokud to neni dotaz, ktery znime."""
    try:
        if len(data) < 12:
            return None
        flags, qd = struct.unpack("!HH", data[2:6])
        if flags & 0x8000 or qd == 0:
            return None
        off = 12
        dotazy = []
        for _ in range(min(qd, 10)):
            name, off = _decode_name(data, off)
            if name is None or off + 4 > len(data):
                return None
            qtype, _qclass = struct.unpack("!HH", data[off:off + 4])
            dotazy.append((name, qtype))
            off += 4
        return dotazy
    except (struct.error, IndexError):
        return None


def _zaznam(name, rtype, rd):
    """Jeden DNS záznam (bez komprese — na odpovedi to staci)."""
    return (_encode_name(name)
            + struct.pack("!HHIH", rtype, MD_CLS, TTL, len(rd)) + rd)


class Odpoved:
    """Odpoví na mDNS dotazy pro host `jmeno.local` a HTTP službu."""

    def __init__(self, ip, port, jmeno="spark"):
        self.ip = ip
        self.port = port
        self.host = jmeno.lower().rstrip(".") + ".local."
        self.inst = jmeno.lower().rstrip(".") + "._http._tcp.local."

        self.sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
        # Sdíleni skupiny — ve Windows běží vlastní mDNS sluzba, nesmi se klidit
        self.sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            self.sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEPORT, 1)
        except (AttributeError, OSError):
            pass
        self.sock.bind(("", MDNS_PORT))
        self.sock.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_IF,
                             socket.inet_aton(ip))
        self.sock.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP,
                             struct.pack("!4s4s", socket.inet_aton(MDNS_GROUP),
                                         socket.inet_aton(ip)))
        self.sock.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_TTL, 255)
        self.sock.settimeout(1.0)

    def _paket(self, dotazy):
        """Sestavi odpoved na dotazy; None, pokud nas nic nezajima."""
        records = []
        for qname, qtype in dotazy:
            q = qname.lower()
            if q == self.host and qtype in (TYPE_A, TYPE_ANY):
                records.append(_zaznam(self.host, TYPE_A, socket.inet_aton(self.ip)))
            elif q == "_http._tcp.local." and qtype in (TYPE_PTR, TYPE_ANY):
                records.append(_zaznam("_http._tcp.local.", TYPE_PTR,
                                       _encode_name(self.inst)))
            elif q == self.inst and qtype in (TYPE_SRV, TYPE_ANY):
                rd = struct.pack("!HHH", 0, 0, self.port) + _encode_name(self.host)
                records.append(_zaznam(self.inst, TYPE_SRV, rd))
            elif q == self.inst and qtype in (TYPE_TXT, TYPE_ANY):
                records.append(_zaznam(self.inst, TYPE_TXT, b"\x00"))
        jedinecne = []
        for r in records:
            if r not in jedinecne:
                jedinecne.append(r)
        if not jedinecne:
            return None
        return (struct.pack("!HHHHHH", 0, 0x8400, 0, len(jedinecne), 0, 0)
                + b"".join(jedinecne))

    def oznami(self):
        """Nezprosova odpoved — reci siti, ze jsme tady (opravi stare vase)."""
        paket = self._paket([(self.host, TYPE_A), (self.inst, TYPE_SRV)])
        if paket:
            self.sock.sendto(paket, (MDNS_GROUP, MDNS_PORT))

    def spustit(self):
        """Hlavni smycka: caka na dotazy a odpovida (unicast + multicast)."""
        self.oznami()
        while True:
            try:
                data, addr = self.sock.recvfrom(1024)
            except socket.timeout:
                continue
            except OSError:
                break
            dotazy = _parse_query(data)
            if not dotazy:
                continue
            paket = self._paket(dotazy)
            if paket is None:
                continue
            if addr[0] != MDNS_GROUP:
                try:
                    self.sock.sendto(paket, addr)
                except OSError:
                    pass
            try:
                self.sock.sendto(paket, (MDNS_GROUP, MDNS_PORT))
            except OSError:
                break

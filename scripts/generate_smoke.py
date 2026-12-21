"""Bake a deterministic, domain-warped smoke sprite using only Python's stdlib.

Run `npm run generate:smoke` after editing the texture. The generated PNG is
served by Vite; Python is not needed on the production server.
"""

import math
from pathlib import Path
import random
import struct
import zlib

SIZE = 256
OUTPUT = Path(__file__).resolve().parents[1] / "src/assets/effects/smoke.png"
RNG = random.Random(31)
GRID = [[RNG.random() for _ in range(64)] for _ in range(64)]


def noise(x, y):
    ix, iy = math.floor(x), math.floor(y)
    fx, fy = x - ix, y - iy
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    a, b = GRID[iy % 64][ix % 64], GRID[iy % 64][(ix + 1) % 64]
    c, d = GRID[(iy + 1) % 64][ix % 64], GRID[(iy + 1) % 64][(ix + 1) % 64]
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy


def fbm(x, y):
    return sum(noise(x * 2**i, y * 2**i) * 0.5**i for i in range(5)) / 1.9375


def chunk(kind, data):
    return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))


def generate():
    pixels = bytearray()
    for row in range(SIZE):
        pixels.append(0)  # PNG filter: none
        for col in range(SIZE):
            x, y = (col + 0.5) / SIZE * 2 - 1, (row + 0.5) / SIZE * 2 - 1
            radius = math.hypot(x, y)
            envelope = max(0, 1 - radius * radius) ** 2.6
            warp = fbm(x * 3 + 12, y * 3 + 7)
            angle = math.atan2(y, x) + 2.8 * (1 - radius) + warp * 1.7
            u, v = math.cos(angle) * radius * 4, math.sin(angle) * radius * 4
            density = fbm(u + warp * 3 + 23, v + warp * 2 + 19)
            filaments = (1 - abs(density * 2 - 1)) ** 5
            alpha = min(1, envelope * (0.12 + filaments * 0.88))
            pixels.extend((255, 255, 255, round(alpha * 255)))
    header = struct.pack(">IIBBBBB", SIZE, SIZE, 8, 6, 0, 0, 0)
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header)
    data += chunk(b"IDAT", zlib.compress(bytes(pixels), 9)) + chunk(b"IEND", b"")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_bytes(data)
    print(f"Generated {OUTPUT.relative_to(OUTPUT.parents[3])} ({len(data):,} bytes)")


if __name__ == "__main__":
    generate()

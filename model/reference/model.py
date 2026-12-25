import random, sys
data = open("data.txt", encoding="utf-8").read()
out = sys.argv[1] if len(sys.argv) > 1 else data[:3]
for _ in range(300):
    ctx = out[-3:]
    nxt = [data[i + len(ctx)] for i in range(len(data) - len(ctx)) if data.startswith(ctx, i)]
    if not nxt:
        break
    out += random.choice(nxt)
print(out)

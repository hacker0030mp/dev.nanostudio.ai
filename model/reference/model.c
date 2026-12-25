#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
int main(int argc, char **argv) {
    static char data[1 << 20], out[4096];
    FILE *f = fopen("data.txt", "rb");
    if (!f) { puts("data.txt not found"); return 1; }
    size_t size = fread(data, 1, sizeof data - 1, f);
    fclose(f);
    srand((unsigned)time(NULL));
    if (argc > 1) snprintf(out, 2048, "%s", argv[1]);
    else memcpy(out, data, size < 9 ? size : 9);
    size_t len = strlen(out);
    for (int s = 0; s < 600; s++) {
        size_t k = len < 9 ? len : 9, count = 0;
        char pick = 0;
        for (size_t i = 0; i + k < size; i++)
            if (!memcmp(data + i, out + len - k, k) && rand() % ++count == 0) pick = data[i + k];
        if (!count) break;
        out[len++] = pick;
    }
    puts(out);
    return 0;
}

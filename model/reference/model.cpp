#include <algorithm>
#include <fstream>
#include <iostream>
#include <iterator>
#include <random>
#include <string>
int main(int argc, char **argv) {
    std::ifstream f("data.txt", std::ios::binary);
    if (!f) { std::cerr << "data.txt not found\n"; return 1; }
    std::string data((std::istreambuf_iterator<char>(f)), {});
    std::mt19937 rng(std::random_device{}());
    std::string out = argc > 1 ? argv[1] : data.substr(0, 9);
    for (int s = 0; s < 600; ++s) {
        size_t k = std::min<size_t>(9, out.size()), count = 0;
        std::string ctx = out.substr(out.size() - k);
        char pick = 0;
        for (size_t i = data.find(ctx); i != std::string::npos && i + k < data.size(); i = data.find(ctx, i + 1))
            if (rng() % ++count == 0) pick = data[i + k];
        if (!count) break;
        out += pick;
    }
    std::cout << out << '\n';
}

using System;
using System.IO;
using System.Text;

class Model {
    static void Main(string[] args) {
        Console.OutputEncoding = Encoding.UTF8;
        var data = File.ReadAllText("data.txt", Encoding.UTF8);
        var rng = new Random();
        var text = args.Length > 0 ? args[0] : data.Substring(0, Math.Min(3, data.Length));
        for (int s = 0; s < 300; s++) {
            int k = Math.Min(3, text.Length), count = 0;
            var ctx = text.Substring(text.Length - k);
            char pick = '\0';
            for (int i = 0; i + k < data.Length; i++)
                if (string.CompareOrdinal(data, i, ctx, 0, k) == 0 && rng.Next(++count) == 0) pick = data[i + k];
            if (count == 0) break;
            text += pick;
        }
        Console.WriteLine(text);
    }
}

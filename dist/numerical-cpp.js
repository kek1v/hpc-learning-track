// Original exercises inspired by Andrew Lumsdaine, Modern C++ for High Performance Computing (2019).
(() => {
  const groups = {0:L("Численные типы и алгоритмы STL","Numerical types and STL algorithms"),3:L("Параллельные алгоритмы STL","Parallel STL algorithms"),6:L("Вычислительные ядра","Numerical kernels")};
  const extended = new Set();
  function add(index, slides, reference, url, title, explanation, code, task, check, answer, skill) {
    const module = window.course[index];
    if (!extended.has(index)) {
      module.skillGroups.push({start:module.skills.length, title:groups[index]});
      extended.add(index);
    }
    module.lessons.push({title:L(...title), explanation:L(...explanation), code, task:L(...task), check:L(...check), answer:L(...answer), slides, reference, url});
    module.skills.push(L(...skill));
  }
  add(0,
      "25–26",
      "Rule of Zero",
      "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rc-zero",
      ["Численный буфер и Rule of Zero","A numerical buffer and the Rule of Zero"],
      ["Если класс хранит отсчёты в std::vector<double>, контейнер управляет памятью. Созданный компилятором конструктор копирования копирует поле, поэтому у двух копий независимые значения. Для такого владельца достаточно конструктора, который задаёт начальное состояние.","A std::vector<double> member manages the sample storage. The compiler-generated copy constructor copies the member, giving each copy independent values. This owner needs only a constructor to set its initial state."],
      "#include <cassert>\n#include <cstddef>\n#include <vector>\n\nstruct Signal {\n    explicit Signal(std::size_t n) : samples(n, 0.0) {}\n    std::vector<double> samples;\n};\n\nint main() {\n    Signal original(3);\n    Signal copy = original;\n    copy.samples.at(1) = 7.0;\n    assert(original.samples.at(1) == 0.0);\n}",
      ["До запуска предскажите обе величины в позиции 1. Затем замените Signal copy на Signal& copy и измените проверку под новый прогноз. Запишите, какой вариант подходит для независимого эталона.","Predict both values at position 1. Replace Signal copy with Signal& copy and update the assertion to match your prediction. Record which form gives an independent reference result."],
      ["Что освободит память при выходе из main?","What releases the storage when main returns?"],
      ["У каждого самостоятельного объекта уничтожается поле samples. Ссылка лишь даёт другое имя исходному объекту.","Each independent object's samples member is destroyed. A reference simply gives the original object another name."],
      ["Проектирую численный буфер с независимым копированием и автоматическим управлением памятью.","Design a numerical buffer with independent copies and automatic storage management."]);
  add(0,
      "46–48",
      "std::lower_bound",
      "https://eel.is/c++draft/alg.binary.search",
      ["Поиск границы в результатах измерений","Finding a boundary in measurements"],
      ["В отсортированном диапазоне std::lower_bound находит первый элемент, который не меньше порога. Если подходящих значений нет, результат равен end(). Алгоритму достаточно forward iterator. Число сравнений логарифмическое, но перемещение по связному списку может потребовать линейного числа шагов.","In a sorted range, std::lower_bound finds the first value at least as large as the threshold, returning end() if none qualifies. A forward iterator suffices. The comparison count is logarithmic, but traversing a linked list can take a linear number of iterator increments."],
      "#include <algorithm>\n#include <iostream>\n#include <iterator>\n#include <list>\n\nint main() {\n    std::list<int> times{2, 4, 4, 9};\n    for (int threshold : {1, 4, 6, 10}) {\n        auto it = std::lower_bound(times.begin(), times.end(), threshold);\n        std::cout << std::distance(times.begin(), it) << ' ';\n    }\n}",
      ["Предскажите четыре позиции. Повторите с пустым списком и с std::vector. Объясните, какие операции нужны, чтобы добраться до середины каждого контейнера.","Predict all four positions. Repeat with an empty list and a std::vector. Explain how each container can reach its midpoint."],
      ["Почему для порога 6 возвращается позиция 3, хотя шестёрки нет?","Why does threshold 6 produce position 3 even though 6 is absent?"],
      ["Первое подходящее значение — 9; позиции считаются с нуля. Полный вывод: 0 1 3 4. Последняя позиция обозначает end(), разыменовывать её нельзя.","The first qualifying value is 9 at zero-based index 3. Output: 0 1 3 4. The last position denotes end() and must not be dereferenced."],
      ["Нахожу границу диапазона с повторами и учитываю категорию итератора.","Find boundaries among duplicates and account for the iterator category."]);
  add(6,
      "27–33",
      "C++ Core Guidelines · Performance",
      "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-performance",
      ["AXPY за один проход","Single-pass AXPY"],
      ["В операции y ← a·x + y промежуточный массив для a·x необязателен. Две реализации ниже делают разное число проходов в исходном коде. Выигрыш во времени зависит от размера данных, компилятора и машины.","AXPY updates y with a·x + y. Storing a·x in a temporary array is optional. The implementations below have different numbers of source-level passes. Their timings depend on input size, compiler and machine."],
      "#include <cassert>\n#include <cstddef>\n#include <vector>\n\nint main() {\n    const std::vector<double> x{1, -2, 3};\n    std::vector<double> y{4, 5, 6}, reference = y, tmp(x.size());\n    for (std::size_t i = 0; i < x.size(); ++i) tmp[i] = 2 * x[i];\n    for (std::size_t i = 0; i < x.size(); ++i) reference[i] += tmp[i];\n    for (std::size_t i = 0; i < x.size(); ++i) y[i] += 2 * x[i];\n    assert(y == reference);\n}",
      ["Проверьте результат вручную, затем вынесите варианты в функции. Для 1024 и 1000000 элементов измерьте каждый пять раз при -O3. Выделяйте tmp до таймера, восстанавливайте y перед запуском и выводите контрольную сумму после таймера.","Check the answer by hand, then extract both variants into functions. Time each five times at -O3 with 1024 and 1000000 elements. Allocate tmp before timing, reset y before each run and print a checksum after timing."],
      ["Что можно утверждать о памяти до любого замера?","What can you say about storage before timing?"],
      ["В первом варианте явно выделен дополнительный вектор из N элементов. Во втором такой буфер не нужен. Для примера результат равен {6,1,12}; отношение времён требует измерения.","The first version explicitly allocates N additional elements. The second needs no such buffer. The example yields {6,1,12}; a timing ratio requires measurement."],
      ["Сравниваю одно- и двухпроходный AXPY при одинаковом входе.","Compare single-pass and two-pass AXPY with identical inputs."]);
  add(6,
      "36–39",
      "C++ Core Guidelines · Performance",
      "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-performance",
      ["Неполные блоки матрицы","Handling partial matrix tiles"],
      ["Блочный обход разбивает область индексов на прямоугольники. На правом и нижнем краях блок может быть короче. Это удобно проверить на транспонировании: адрес элемента (i,j) в исходной матрице равен i·cols+j, а в результате — j·rows+i.","A tiled traversal divides the index space into rectangles. Tiles along the right and bottom edges can be smaller. For a transpose, source element (i,j) is at i·cols+j; its destination is j·rows+i."],
      "#include <algorithm>\n#include <cassert>\n#include <numeric>\n#include <vector>\n\nint main() {\n    const int rows = 3, cols = 5, tile = 2;\n    std::vector<int> src(rows * cols), dst(src.size(), -1);\n    std::iota(src.begin(), src.end(), 0);\n    for (int r = 0; r < rows; r += tile)\n        for (int c = 0; c < cols; c += tile)\n            for (int i = r; i < std::min(r + tile, rows); ++i)\n                for (int j = c; j < std::min(c + tile, cols); ++j)\n                    dst[j * rows + i] = src[i * cols + j];\n    for (int k = 0; k < rows * cols; ++k)\n        assert(dst[k] == (k % rows) * cols + k / rows);\n}",
      ["Нарисуйте блоки для 3×5. Прогоните пример с tile равным 1, 2 и 8, затем с размерами 1×5 и 4×4. Объясните, почему tile должен быть положительным.","Sketch the tiles for 3×5. Try tile sizes 1, 2 and 8, then dimensions 1×5 and 4×4. Explain why the tile size must be positive."],
      ["Каков размер блока, который начинается с (2,4) в исходном примере?","How large is the tile starting at (2,4) in the original example?"],
      ["Остаются одна строка и один столбец. Значение 14 записывается по индексу 4·3+2=14. Проверка всех позиций также ловит ошибки внутри матрицы.","One row and one column remain. Value 14 lands at index 4·3+2=14. Checking every position also detects errors in the interior."],
      ["Проверяю границы блоков на прямоугольной матрице нечётного размера.","Test tile boundaries on a rectangular matrix with odd dimensions."]);
  add(3,
      "50–56",
      "std::reduce / std::accumulate",
      "https://eel.is/c++draft/numeric.ops",
      ["Порядок сложения в std::reduce","Summation order in std::reduce"],
      ["std::accumulate проходит диапазон по порядку. std::reduce из C++17 допускает перестановку и перегруппировку даже без политики параллельного выполнения. При сложении double округление промежуточной суммы может изменить итог. Политика std::execution::par разрешает параллельный запуск; фактическое число потоков выбирает реализация.","std::accumulate processes the range in order. C++17 std::reduce permits reordering and regrouping even without a parallel execution policy. Rounding of intermediate double sums can affect the result. std::execution::par permits parallelism; the implementation chooses how many threads to use."],
      "#include <execution>\n#include <iostream>\n#include <numeric>\n#include <vector>\n\nint main() {\n    const std::vector<double> x{1e16, 1.0, -1e16};\n    std::cout << std::accumulate(x.begin(), x.end(), 0.0) << '\\n'\n              << std::reduce(std::execution::par, x.begin(), x.end(), 0.0)\n              << '\\n';\n}",
      ["Соберите в C++17 без fast-math. Запишите оба результата. Поменяйте местами два последних элемента и повторите. Если библиотеке для par нужен внешний backend, проверьте вариант std::reduce без аргумента политики.","Build in C++17 without fast-math. Record both results. Swap the last two elements and repeat. If your library requires an external backend for par, test std::reduce without the policy argument."],
      ["Доказывает ли совпадение двух ответов, что порядок вычислений гарантирован?","Does agreement between the outputs prove a guaranteed evaluation order?"],
      ["Нет. Для обычного IEEE binary64 с округлением к ближайшему (1e16 + 1) округляется до 1e16. Если сначала сократить противоположные числа, останется 1. Один запуск показывает лишь один допустимый результат.","No. With IEEE binary64 and round-to-nearest, (1e16 + 1) rounds to 1e16. Cancelling the opposite values first leaves 1. One run shows only one permitted result."],
      ["Объясняю расхождения редукций и проверяю влияние порядка сложения.","Explain discrepancies between reductions and test the effect of summation order."]);
})();

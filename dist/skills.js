// Skill indices match lesson indices and preserve previously saved checkmarks.
const skillCatalog = [
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Типы, коллекции и интерфейсы функций",
     "Types, containers and function interfaces"
    ]
   },
   {
    "start": 3,
    "title": [
     "Проверка входных данных и границ",
     "Input validation and bounds"
    ]
   },
   {
    "start": 7,
    "title": [
     "Представление данных и алгоритмы",
     "Data representation and algorithms"
    ]
   },
   {
    "start": 12,
    "title": [
     "Файлы и командная строка",
     "Files and command-line interfaces"
    ]
   },
   {
    "start": 14,
    "title": [
     "Сборка, тестирование и отладка",
     "Building, testing and debugging"
    ]
   }
  ],
  "skills": [
   [
    "Выбираю между int и double и объясняю, когда целочисленное деление отбрасывает дробную часть.",
    "Choose between int and double and explain when integer division discards the fractional part."
   ],
   [
    "Вычисляю сумму и среднее элементов std::vector с помощью цикла по диапазону; отдельно обрабатываю пустой вектор.",
    "Compute the sum and mean of a std::vector using a range-based for loop and handle empty input separately."
   ],
   [
    "Пишу функцию с параметром const std::vector<int>& и объясняю, почему вызов не копирует вектор и какие изменения запрещает const.",
    "Write a function that takes const std::vector<int>& and explain how the reference avoids a copy and what const prevents."
   ],
   [
    "Проверяю условие на обеих границах допустимого диапазона и сразу за ними.",
    "Test a condition at both ends of a valid range and just outside it."
   ],
   [
    "Различаю ошибку чтения числа и число вне допустимого диапазона.",
    "Distinguish a failed numeric read from a value outside the allowed range."
   ],
   [
    "Делю диапазон индексов на два полуинтервала без пропусков и повторов.",
    "Split an index range into two half-open intervals without gaps or overlap."
   ],
   [
    "Разбираю строку измерения и отклоняю запись с неверным числом или лишним полем.",
    "Parse a measurement record and reject invalid numbers and extra fields."
   ],
   [
    "Описываю результат замера через struct и выбираю записи по числу потоков.",
    "Represent a measurement with a struct and select records by thread count."
   ],
   [
    "Предсказываю, как изменение элемента отразится на копии вектора и на ссылке на него.",
    "Predict how an element update affects a vector copy and a reference to the original."
   ],
   [
    "Возвращаю std::optional, когда у пустого набора измерений нет максимума.",
    "Use std::optional to represent the absence of a maximum for empty input."
   ],
   [
    "Задаю условие поиска лямбда-выражением и сверяю результат алгоритма с обычным циклом.",
    "Use a lambda as a search predicate and check the algorithm against a loop."
   ],
   [
    "Вычисляю медиану для чётного и нечётного числа измерений и объясняю влияние выброса на среднее.",
    "Compute the median for even and odd sample sizes and explain how an outlier affects the mean."
   ],
   [
    "Различаю отсутствующий файл, пустой файл и ошибку формата записи.",
    "Distinguish a missing file, an empty file and a malformed record."
   ],
   [
    "Проверяю argc перед чтением argv и корректно принимаю путь с пробелами.",
    "Check argc before reading argv and accept file paths containing spaces."
   ],
   [
    "Разношу объявление и определение функции по файлам и диагностирую ошибку компоновки.",
    "Separate a function declaration from its definition and diagnose a linker error."
   ],
   [
    "Настраиваю CMake и собираю проект в отдельном каталоге сборки.",
    "Configure a CMake project and build it in a separate build directory."
   ],
   [
    "Проверяю контракт функции на граничных данных и запускаю тест через CTest.",
    "Test a function's contract at boundary values and run the test with CTest."
   ],
   [
    "В GDB ставлю точку останова и по значениям переменных нахожу причину неверного результата.",
    "Set a breakpoint in GDB and inspect variables to explain an incorrect result."
   ],
   [
    "Собираю утилиту analyze FILE KERNEL, которая читает замеры, фильтрует их по имени и вычисляет медиану.",
    "Build an analyze FILE KERNEL tool that reads measurements, filters by kernel name and reports the median."
   ]
  ]
 },
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Рабочий каталог и запуск программ",
     "Working directories and program execution"
    ]
   },
   {
    "start": 3,
    "title": [
     "Поиск и обработка журналов",
     "Search and log processing"
    ]
   },
   {
    "start": 5,
    "title": [
     "Процессы и воспроизводимые запуски",
     "Processes and reproducible runs"
    ]
   }
  ],
  "skills": [
   [
    "Нахожу файл относительно текущего каталога и проверяю путь командой pwd.",
    "Locate a file relative to the working directory and verify the directory with pwd."
   ],
   [
    "Собираю программу через g++, исправляю первую ошибку компилятора и запускаю исполняемый файл.",
    "Build with g++, fix the first compiler diagnostic and run the executable."
   ],
   [
    "Раздельно сохраняю stdout и stderr и проверяю код завершения команды.",
    "Redirect stdout and stderr separately and check the command's exit status."
   ],
   [
    "Нахожу в дереве проекта исходные файлы и строки с нужным объявлением.",
    "Find source files and lines containing a declaration in a project tree."
   ],
   [
    "Отбираю успешные запуски из журнала и вычисляю по ним статистику в shell-конвейере.",
    "Filter successful runs from a log and calculate statistics in a shell pipeline."
   ],
   [
    "Проверяю права файла и объясняю разницу между ./run.sh и bash run.sh.",
    "Inspect file permissions and explain the difference between ./run.sh and bash run.sh."
   ],
   [
    "Нахожу PID запущенного мной фонового процесса и дожидаюсь его завершения через wait.",
    "Identify the PID of a background process I started and wait for it to finish."
   ],
   [
    "Записываю архитектуру, версию компилятора и параметры сборки для повторного замера.",
    "Record the architecture, compiler version and build flags so a measurement can be repeated."
   ],
   [
    "Пишу Bash-сценарий, который собирает программу, сравнивает вывод с эталоном и сообщает об ошибке.",
    "Write a Bash script that builds the program, compares output with a reference and reports failure."
   ]
  ]
 },
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Индекс и ветки",
     "Staging and branches"
    ]
   },
   {
    "start": 2,
    "title": [
     "Проверка изменений и история",
     "Reviewing changes and history"
    ]
   },
   {
    "start": 5,
    "title": [
     "Слияние и совместная работа",
     "Merging and collaboration"
    ]
   }
  ],
  "skills": [
   [
    "Проверяю содержимое индекса и создаю коммит с одним законченным изменением.",
    "Inspect the staged patch and commit a single coherent change."
   ],
   [
    "Создаю отдельную ветку для эксперимента и возвращаюсь на исходную ветку.",
    "Create a branch for an experiment and switch back to the original branch."
   ],
   [
    "Читаю diff перед ревью и проверяю, что в патч вошли только нужные правки.",
    "Read the diff before review and verify that the patch contains only the intended changes."
   ],
   [
    "Различаю версии файла в рабочем каталоге, индексе и HEAD.",
    "Distinguish the working-tree, index and HEAD versions of a file."
   ],
   [
    "По истории коммитов нахожу изменение параметра эксперимента.",
    "Trace an experiment parameter change through the commit history."
   ],
   [
    "Разрешаю конфликт настроек при слиянии и проверяю итоговый файл.",
    "Resolve a configuration merge conflict and verify the resulting file."
   ],
   [
    "Отменяю ошибочный коммит с помощью git revert, сохраняя историю.",
    "Undo a faulty commit with git revert while preserving history."
   ],
   [
    "Передаю изменения между локальными копиями через удалённый репозиторий.",
    "Exchange changes between local clones through a remote repository."
   ],
   [
    "Сравниваю две версии эксперимента и связываю результат с конкретным коммитом.",
    "Compare two experiment revisions and associate the result with a specific commit."
   ]
  ]
 },
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Запуск потоков и разделение работы",
     "Thread lifetime and work partitioning"
    ]
   },
   {
    "start": 2,
    "title": [
     "Общее состояние и передача результатов",
     "Shared state and results"
    ]
   },
   {
    "start": 6,
    "title": [
     "Координация потоков",
     "Thread coordination"
    ]
   }
  ],
  "skills": [
   [
    "Запускаю std::thread и вызываю join перед чтением результата.",
    "Start a std::thread and join it before reading its result."
   ],
   [
    "Делю массив между потоками без пересечений и потери последнего элемента.",
    "Partition an array across threads without overlap or dropping the last element."
   ],
   [
    "Защищаю обновление общего счётчика одним mutex для всех потоков.",
    "Protect updates to a shared counter with the same mutex across threads."
   ],
   [
    "Выбираю захват по значению или по ссылке с учётом времени жизни параметра потока.",
    "Choose value or reference capture based on the lifetime of a thread argument."
   ],
   [
    "Использую атомарный счётчик для учёта завершённых заданий.",
    "Use an atomic counter to count completed tasks."
   ],
   [
    "Получаю результат асинхронной задачи через std::future.",
    "Retrieve the result of an asynchronous task through std::future."
   ],
   [
    "Жду выполнения условия через condition_variable и предикат.",
    "Wait for a condition using a condition_variable and a predicate."
   ],
   [
    "Согласованно захватываю два mutex при операции над двумя ресурсами.",
    "Acquire two mutexes together for an operation on two resources."
   ],
   [
    "Строю локальные гистограммы по потокам и объединяю частоты без гонки данных.",
    "Build per-thread histograms and merge their counts without a data race."
   ]
  ]
 },
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Параллельные циклы и редукции",
     "Parallel loops and reductions"
    ]
   },
   {
    "start": 3,
    "title": [
     "Область видимости и планирование",
     "Data sharing and scheduling"
    ]
   },
   {
    "start": 5,
    "title": [
     "Барьеры и задачи",
     "Barriers and tasks"
    ]
   }
  ],
  "skills": [
   [
    "Распределяю независимые итерации между потоками с помощью omp parallel for.",
    "Distribute independent iterations across threads with omp parallel for."
   ],
   [
    "Суммирую частичные результаты через reduction и сверяю сумму с последовательным расчётом.",
    "Combine partial sums with reduction and check the result against a serial calculation."
   ],
   [
    "Измеряю ускорение цикла при разном числе потоков на одинаковых данных.",
    "Measure loop speedup at different thread counts using the same input."
   ],
   [
    "Различаю shared и private для переменных параллельной области.",
    "Distinguish shared and private variables in a parallel region."
   ],
   [
    "Сравниваю распределение итераций при разных режимах schedule.",
    "Compare iteration assignment under different schedule policies."
   ],
   [
    "Ставлю барьер между фазами, когда вторая читает результаты первой.",
    "Place a barrier between phases when the second consumes results from the first."
   ],
   [
    "Применяю collapse к вложенным циклам с независимыми итерациями.",
    "Apply collapse to nested loops with independent iterations."
   ],
   [
    "Дожидаюсь завершения дочерних задач с помощью taskwait.",
    "Wait for child tasks to complete with taskwait."
   ],
   [
    "Распараллеливаю матрично-векторное произведение по строкам и сверяю результат с эталоном.",
    "Parallelize a matrix–vector product by row and check it against a reference."
   ]
  ]
 },
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Ранги и обмен сообщениями",
     "Ranks and messages"
    ]
   },
   {
    "start": 2,
    "title": [
     "Коллективные операции и разбиение данных",
     "Collectives and data partitioning"
    ]
   },
   {
    "start": 6,
    "title": [
     "Соседние процессы и незавершённые операции",
     "Neighbor exchange and outstanding operations"
    ]
   }
  ],
  "skills": [
   [
    "Определяю ранг процесса и число процессов в коммуникаторе.",
    "Determine a process's rank and the size of its communicator."
   ],
   [
    "Согласую источник, получателя и тег в паре MPI_Send и MPI_Recv.",
    "Match source, destination and tag between MPI_Send and MPI_Recv."
   ],
   [
    "Собираю сумму на корневом процессе с помощью MPI_Reduce.",
    "Combine local sums on the root process with MPI_Reduce."
   ],
   [
    "Рассылаю параметр с корневого процесса всем рангам через MPI_Bcast.",
    "Broadcast a parameter from the root to every rank with MPI_Bcast."
   ],
   [
    "Распределяю остаток при разбиении массива, в том числе когда процессов больше, чем элементов.",
    "Distribute remainder elements, including when there are more processes than elements."
   ],
   [
    "Задаю размеры блоков и смещения для MPI_Scatterv.",
    "Set block counts and displacements for MPI_Scatterv."
   ],
   [
    "Организую обмен между соседними рангами в кольце.",
    "Exchange data between neighboring ranks in a ring."
   ],
   [
    "Сохраняю буфер неблокирующей передачи до завершения операции в MPI_Waitall.",
    "Keep a nonblocking communication buffer valid until MPI_Waitall completes."
   ],
   [
    "Вычисляю глобальное среднее по сумме и числу элементов для блоков разного размера.",
    "Compute a global mean from sums and counts for uneven partitions."
   ]
  ]
 },
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Локальность и размещение данных",
     "Locality and data layout"
    ]
   },
   {
    "start": 3,
    "title": [
     "Рабочий набор и порядок обхода",
     "Working sets and traversal"
    ]
   },
   {
    "start": 6,
    "title": [
     "Объём трафика и буферы",
     "Memory traffic and buffers"
    ]
   }
  ],
  "skills": [
   [
    "По индексам матрицы определяю, в каком порядке цикл читает соседние элементы памяти.",
    "Use matrix indices to identify the traversal order that reads adjacent memory locations."
   ],
   [
    "Различаю size и capacity у std::vector и выбираю момент для reserve.",
    "Distinguish std::vector size from capacity and decide when to call reserve."
   ],
   [
    "Сравниваю массив структур с отдельными массивами полей по шагу между читаемыми значениями.",
    "Compare an array of structures with separate field arrays using the stride between accessed values."
   ],
   [
    "Вычисляю рабочий набор в байтах по числу массивов, их длине и типу элементов.",
    "Calculate working-set size from the number of arrays, their lengths and element types."
   ],
   [
    "Измеряю влияние шага доступа на время обхода массива.",
    "Measure how access stride affects array traversal time."
   ],
   [
    "Транспонирую матрицу блоками и обрабатываю неполные блоки на краях.",
    "Transpose a matrix in tiles and handle partial tiles at the boundaries."
   ],
   [
    "Объединяю два прохода по массиву и проверяю, какие чтения и записи удалось исключить.",
    "Fuse two array traversals and identify the reads and writes eliminated."
   ],
   [
    "Повторно использую выходной буфер при обработке входов разной длины.",
    "Reuse an output buffer across inputs of different lengths."
   ],
   [
    "Рассчитываю эффективную пропускную способность в GB/s по полезным байтам и времени.",
    "Calculate effective bandwidth in GB/s from useful bytes transferred and elapsed time."
   ]
  ]
 },
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Зависимости и границы векторного цикла",
     "Dependencies and vector loop bounds"
    ]
   },
   {
    "start": 3,
    "title": [
     "Дорожки, память и условия",
     "Lanes, memory and conditionals"
    ]
   },
   {
    "start": 6,
    "title": [
     "Точность и диагностика компилятора",
     "Numerical accuracy and compiler diagnostics"
    ]
   }
  ],
  "skills": [
   [
    "Нахожу зависимость между итерациями, которая мешает прямой векторизации.",
    "Identify a loop-carried dependency that prevents straightforward vectorization."
   ],
   [
    "По отчёту GCC определяю, какой цикл векторизован и почему другой пропущен.",
    "Use a GCC report to identify a vectorized loop and explain why another was missed."
   ],
   [
    "Проверяю обработку остатка на длинах меньше, равных и больше ширины вектора.",
    "Test tail handling at lengths below, equal to and above the vector width."
   ],
   [
    "Вычисляю число дорожек по разрядности регистра и размеру элемента.",
    "Calculate the lane count from register width and element size."
   ],
   [
    "Проверяю, как перекрытие входного и выходного диапазонов меняет результат цикла.",
    "Check how overlapping input and output ranges affect loop results."
   ],
   [
    "Проверяю условную обработку элементов на положительных, нулевых и отрицательных данных.",
    "Test conditional element processing with positive, zero and negative inputs."
   ],
   [
    "Объясняю, почему смена порядка сложения float может изменить сумму.",
    "Explain why reordering float additions can change the sum."
   ],
   [
    "Сопоставляю диагностику векторизации Clang со строкой исходного цикла.",
    "Match Clang vectorization diagnostics to the source loop."
   ],
   [
    "Проверяю скалярное произведение на пустом массиве и на длине с неполной последней группой.",
    "Test a dot product on empty input and on a length with a partial final vector."
   ]
  ]
 },
 {
  "groups": [
   {
    "start": 0,
    "title": [
     "Исходный замер и профиль CPU",
     "Baseline timing and CPU profiling"
    ]
   },
   {
    "start": 3,
    "title": [
     "Статистика и масштабирование",
     "Timing statistics and scaling"
    ]
   },
   {
    "start": 6,
    "title": [
     "Распределённые эксперименты",
     "Distributed experiments"
    ]
   }
  ],
  "skills": [
   [
    "Измеряю время одной и той же задачи несколько раз при одинаковых параметрах сборки.",
    "Time the same workload repeatedly using the same build settings."
   ],
   [
    "По выборкам perf нахожу функцию, на которую приходится большая доля времени CPU.",
    "Use perf samples to locate a function that accounts for a large share of CPU time."
   ],
   [
    "Описываю в README входные данные, команды запуска и проверку корректности результата.",
    "Document inputs, run commands and correctness checks in a README."
   ],
   [
    "Вычисляю медиану и разброс повторных замеров и замечаю выбросы.",
    "Calculate the median and spread of repeated timings and identify outliers."
   ],
   [
    "Измеряю этапы программы по отдельности, исключая подготовку данных из времени вычисления.",
    "Time program stages separately and exclude input preparation from compute time."
   ],
   [
    "Рассчитываю ускорение и эффективность по времени и числу исполнителей.",
    "Calculate parallel speedup and efficiency from runtimes and worker count."
   ],
   [
    "Определяю длительность параллельной фазы по времени самого медленного ранга MPI.",
    "Measure a parallel phase by the elapsed time of the slowest MPI rank."
   ],
   [
    "Меняю один параметр эксперимента и сравниваю результаты после прогрева.",
    "Vary one experimental parameter at a time and compare results after warm-up."
   ],
   [
    "Сравниваю реализацию скалярного произведения на MPI и OpenMP с последовательным эталоном.",
    "Validate an MPI and OpenMP dot product against a serial reference."
   ]
  ]
 }
];
for(const [index, module] of window.course.entries()){
  const catalog=skillCatalog[index];
  module.skills=catalog.skills.map(([ru,en])=>L(ru,en));
  module.skillGroups=catalog.groups.map(({start,title})=>({start,title:L(...title)}));
}

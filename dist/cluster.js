(() => {
  function extend(index, category, rows) {
    const module = window.course[index];
    module.skillGroups.push({start:module.skills.length, title:L(...category)});
    for (const row of rows) {
      module.lessons.push({title:L(...row.title), explanation:L(...row.explanation), code:row.code,
        task:L(...row.task), check:L(...row.check), answer:L(...row.answer)});
      module.skills.push(L(...row.skill));
    }
  }
  extend(1, ["Работа на кластере","Working on a cluster"], [
    {
      title: ["Первое задание Slurm","Your first Slurm job"],
      explanation: ["На узле входа подготовьте файлы. Тяжёлые вычисления выполняют выделенные узлы. sbatch ставит скрипт в очередь и возвращает номер задания. Директивы #SBATCH размещают до первой исполняемой команды.","Prepare files on the login node. Allocated compute nodes run the workload. sbatch queues a script and returns a job ID. Place #SBATCH directives before the first executable command."],
      code: "#!/bin/bash\n#SBATCH --ntasks=1\n#SBATCH --time=00:02:00\n#SBATCH --output=host-%j.out\nsrun hostname",
      task: ["Сохраните host.sh. Локально проверьте синтаксис командой bash -n host.sh. На кластере добавьте account и partition из инструкции центра, если они обязательны. Выполните sbatch host.sh, затем squeue -u \"$USER\". После завершения откройте host-<номер>.out.","Save host.sh. Check its shell syntax locally with bash -n host.sh. On a cluster, add the account and partition required by your site. Run sbatch host.sh, then squeue -u \"$USER\". Open host-<jobid>.out after completion."],
      check: ["Команда вернула Submitted batch job 42. Что уже известно и где искать результат?","What does Submitted batch job 42 establish, and where will output appear?"],
      answer: ["Планировщик принял задание. Оно может ждать ресурсов. При запуске вывод hostname попадёт в host-42.out в рабочем каталоге задания.","The scheduler accepted the job. It may still be waiting for resources. When it runs, hostname writes to host-42.out in the job working directory."],
      skill: ["Отправляю batch-задание и нахожу его вывод по JobID.","Submit a batch job and locate its output by job ID."]
    },
    {
      title: ["Диагностика завершившегося задания","Diagnosing a finished job"],
      explanation: ["Исчезновение из squeue означает, что задание больше не видно в очереди. Если в центре включён учёт, sacct показывает итоговое состояние и отдельные шаги. Сохраните stderr вместе с параметрами запуска.","A job disappearing from squeue is a cue to check its outcome. Where accounting is enabled, sacct reports job and step records. Keep stderr together with the launch parameters."],
      code: "sacct -j 42 --format=JobID,State,ExitCode,Elapsed,Timelimit\n# Example records:\n# 42        TIMEOUT    0:0  00:02:01  00:02:00\n# 43        FAILED     2:0  00:00:01  00:02:00",
      task: ["По учебным строкам запишите отдельную гипотезу и следующую проверку для 42 и 43. При доступе к Slurm подставьте номер своего задания и сравните запись всего задания с записью .batch.","Use the sample rows to record a hypothesis and a next check for each job. With Slurm access, substitute your own job ID and compare its allocation and .batch records."],
      check: ["Какое задание стоит сначала проверить на ошибку аргументов и почему?","Which job would you inspect for an argument error first, and why?"],
      answer: ["43 завершилось через секунду с кодом 2. Проверьте stderr и аргументы программы: сам код не устанавливает причину. Для 42 сравните время малого контрольного запуска с лимитом.","Job 43 exited after one second with code 2. Inspect stderr and the arguments; the code alone does not establish the cause. For 42, compare a small trial run with the time limit."],
      skill: ["Разбираю сбой по состоянию Slurm, коду выхода и журналу.","Diagnose a failed run using Slurm state, exit code and logs."]
    },
    {
      title: ["Массив заданий для серии экспериментов","Job arrays for parameter sweeps"],
      explanation: ["Каждый элемент массива получает собственный SLURM_ARRAY_TASK_ID. Индекс выбирает входные параметры. Раздельные имена файлов сохраняют результаты всех запусков.","Each array task gets a SLURM_ARRAY_TASK_ID. Use it to select inputs. Distinct output filenames preserve every run."],
      code: "#!/bin/bash\n#SBATCH --array=0-2%2\n#SBATCH --time=00:02:00\n#SBATCH --output=sweep-%A-%a.out\nsizes=(100 200 400)\nn=${sizes[${SLURM_ARRAY_TASK_ID:?}]}\nawk -v n=\"$n\" 'BEGIN {print n, n*(n+1)/2}'",
      task: ["Сохраните sweep.sh. Без кластера выполните for i in 0 1 2; do SLURM_ARRAY_TASK_ID=$i bash sweep.sh; done. Проверьте суммы вручную. В Slurm запустите sbatch sweep.sh и сопоставьте индекс, файл и результат.","Save sweep.sh. Without a cluster, run for i in 0 1 2; do SLURM_ARRAY_TASK_ID=$i bash sweep.sh; done. Verify the sums by hand. With Slurm, submit sweep.sh and match each task ID to its file and result."],
      check: ["Что ограничивает %2 и какая строка должна получиться при индексе 2?","What does %2 limit and what should task 2 print?"],
      answer: ["Одновременно могут выполняться до двух элементов. Индекс 2 выбирает 400, сумма целых от 1 до 400 равна 80200.","At most two array tasks can run at once. Index 2 selects 400, and the sum from 1 through 400 is 80200."],
      skill: ["Организую серию запусков через Slurm job arrays.","Run parameter sweeps with Slurm job arrays."]
    }
  ]);
  extend(4, ["Ресурсы кластера","Cluster resources"], [
    {
      title: ["Согласование OpenMP и Slurm","Matching OpenMP threads to Slurm resources"],
      explanation: ["Один процесс OpenMP создаёт команду потоков. Для такого запуска задайте одну задачу Slurm и несколько CPU на задачу. OMP_NUM_THREADS сообщает среде OpenMP желаемый размер команды.","One OpenMP process creates a team of threads. Request one Slurm task with multiple CPUs per task. OMP_NUM_THREADS sets the requested team size."],
      code: "#!/bin/bash\n#SBATCH --ntasks=1\n#SBATCH --cpus-per-task=4\n#SBATCH --time=00:05:00\nexport OMP_NUM_THREADS=\"$SLURM_CPUS_PER_TASK\"\nexport OMP_PLACES=cores\nexport OMP_PROC_BIND=close\nsrun ./team",
      task: ["Соберите team из короткой программы с #include <omp.h> и #include <cstdio>: внутри main создайте область #pragma omp parallel, а внутри неё выполните std::printf(\"%d/%d\\n\", omp_get_thread_num(), omp_get_num_threads());. Обе директивы #include и директива #pragma начинаются с отдельных строк. Соберите g++ -fopenmp team.cpp -o team. Локально сравните OMP_NUM_THREADS=1 ./team и OMP_NUM_THREADS=2 ./team. На кластере запустите скрипт и запишите фактическое число потоков.","Build team.cpp with <omp.h> and <cstdio>. Inside main place #pragma omp parallel on its own line, followed by std::printf(\"%d/%d\\n\", omp_get_thread_num(), omp_get_num_threads());. Compile with g++ -fopenmp team.cpp -o team. Compare OMP_NUM_THREADS=1 ./team and OMP_NUM_THREADS=2 ./team locally. On a cluster submit the script and record the observed team size."],
      check: ["Почему четыре задачи по четыре потока отличаются от одной задачи с четырьмя CPU?","Why do four tasks with four threads each differ from one task with four CPUs?"],
      answer: ["В первом случае запускаются четыре процесса, каждый может создать четыре потока. Это до 16 потоков и четыре независимых адресных пространства.","The first configuration launches four processes that can create four threads each. That gives up to 16 threads across four separate address spaces."],
      skill: ["Согласую число задач Slurm и потоков OpenMP с выделенными CPU.","Match Slurm tasks and OpenMP threads to allocated CPUs."]
    }
  ]);
  extend(8, ["Интерпретация измерений","Interpreting measurements"], [
    {
      title: ["Защита результата масштабирования","Defending a scaling result"],
      explanation: ["При strong scaling фиксируют общий объём работы. При weak scaling фиксируют работу на процесс. Используйте медиану нескольких замеров одного и того же участка программы и проверьте правильность результата для каждого входа.","Strong scaling holds total work fixed. Weak scaling holds work per process fixed. Take the median of repeated timings of the same interval and check correctness for every input."],
      code: "# ranks,total_elements,seconds (three runs)\n1,1000000,10.0 10.1 9.9\n4,1000000,3.9 4.0 4.1\n4,4000000,12.4 12.5 12.6",
      task: ["По таблице рассчитайте ускорение и эффективность strong scaling, затем эффективность weak scaling относительно одного процесса. Повторите эксперимент на итоговом проекте при доступном числе ядер. В README приложите входы, команды, проверку результата и границы замеренного участка.","Calculate strong-scaling speedup and efficiency, then weak-scaling efficiency relative to one process. Repeat with the capstone on the cores available. Record inputs, commands, correctness checks and timing boundaries in the README."],
      check: ["Можно ли по трём строкам определить, что основное ограничение — обмен MPI?","Do these three rows establish that MPI communication is the main bottleneck?"],
      answer: ["Нет. Для фиксированной задачи ускорение 10/4 = 2,5, эффективность 62,5%. Для фиксированной нагрузки на процесс эффективность 10/12,5 = 80%. Чтобы проверить гипотезу об обменах, измерьте фазы вычислений и коммуникаций по процессам и сравните критический путь.","No. For fixed work the speedup is 10/4 = 2.5 and efficiency is 62.5%. For fixed work per process efficiency is 10/12.5 = 80%. To test the communication hypothesis, measure compute and communication phases across ranks and compare the critical path."],
      skill: ["Различаю strong scaling и weak scaling и обосновываю выводы измерениями.","Distinguish strong and weak scaling and defend conclusions with measurements."]
    }
  ]);
})();

window.englishQuiz = [
 [
  [
   "How can double mean = 9 / 4 produce 2.25?",
   [
    "static_cast<double>(9) / 4",
    "static_cast<double>(9 / 4)",
    "Only increase output precision"
   ],
   "Convert one operand before dividing. Integer division discards the fractional part."
  ],
  [
   "What is the sum of an empty std::vector<int> when the accumulator starts at zero?",
   [
    "0",
    "The first element",
    "The buffer capacity"
   ],
   "A range-based loop performs no iterations on an empty vector."
  ],
  [
   "Which signature reads a large vector without copying it?",
   [
    "double sum(const std::vector<double>& v)",
    "double sum(std::vector<double> v)",
    "double sum(const std::vector<double> v)"
   ],
   "The reference uses the existing object. const prevents modification through that reference."
  ]
 ],
 [
  [
   "From /tmp/run, where does the shell look for ./data/input.txt?",
   [
    "/tmp/run/data/input.txt",
    "/data/input.txt",
    "In your home directory"
   ],
   "Relative paths start in the current working directory. Use pwd to display it."
  ],
  [
   "After g++ main.cpp -o bench succeeds, how do you run the program?",
   [
    "./bench",
    "./main.cpp",
    "cd bench"
   ],
   "-o names the executable. ./ specifies the current directory."
  ],
  [
   "How can you save output and diagnostics in separate files?",
   [
    "./bench > result.txt 2> errors.txt",
    "./bench > result.txt 2>&1",
    "./bench < result.txt"
   ],
   "File descriptor 1 is stdout and 2 is stderr. Redirect them separately."
  ]
 ],
 [
  [
   "After git add main.cpp you edit the file again. What does an ordinary git commit include?",
   [
    "The version staged by git add",
    "The latest version on disk",
    "Both versions as separate commits"
   ],
   "A commit records the index. Stage the file again to include the later edit."
  ],
  [
   "How do you start an experiment on a new branch at the current commit?",
   [
    "git switch -c optimize",
    "git branch -d optimize",
    "git status --short"
   ],
   "switch -c creates a branch and switches to it."
  ],
  [
   "How do you inspect the exact patch staged for the next commit?",
   [
    "git diff --staged",
    "git log -1",
    "git diff --name-only HEAD~1 HEAD"
   ],
   "Comparing the index with HEAD shows the staged patch."
  ]
 ],
 [
  [
   "Why call worker.join() before reading the result?",
   [
    "To wait for the worker and observe its writes",
    "To start the worker",
    "To assign a physical core"
   ],
   "The worker's completion synchronizes with the successful return from join."
  ],
  [
   "Two workers process [0,2) and [2,5). How often is element 2 processed?",
   [
    "Once",
    "Twice",
    "Never"
   ],
   "The first range excludes its upper bound. The second begins at index 2."
  ],
  [
   "Two threads increment count using different local mutexes. What should change?",
   [
    "Protect access with one shared mutex",
    "Change int to long",
    "Increase the iteration count"
   ],
   "Separate mutexes cannot coordinate access to the same counter."
  ]
 ],
 [
  [
   "Which loop can use omp parallel for directly?",
   [
    "out[i] = in[i] * 2 with independent arrays",
    "a[i] = a[i-1] + 1 for i > 0",
    "push_back into one shared vector"
   ],
   "Each iteration writes its own element and reads unchanged input."
  ],
  [
   "What does reduction(+:sum) do?",
   [
    "Combines the threads' partial sums",
    "Makes all threads update one cell simultaneously",
    "Divides the result by the thread count"
   ],
   "Each thread accumulates a partial result. OpenMP combines them."
  ],
  [
   "The same task takes 12 seconds on one thread and 5 on four. What is the speedup?",
   [
    "2.4",
    "4",
    "0.42"
   ],
   "Speedup is T1 / Tp, so 12 / 5 = 2.4."
  ]
 ],
 [
  [
   "Four processes execute the same cout without a rank condition. How many lines are printed if each prints one line?",
   [
    "Four",
    "One",
    "Eight"
   ],
   "Each process runs its own copy of the program. Output order can vary."
  ],
  [
   "A message uses tag 7. A blocking receive expects tag 8 from the same source. What happens if no other message arrives?",
   [
    "The receive keeps waiting",
    "MPI changes the message tag",
    "The receive returns an empty array"
   ],
   "MPI matches messages using the communicator, source and tag."
  ],
  [
   "Three ranks contribute 2, 3 and 5 to MPI_Reduce with MPI_SUM. Where is the result?",
   [
    "10 on the root rank",
    "10 on every rank",
    "Only on the rank with the largest contribution"
   ],
   "MPI_Reduce writes into the root receive buffer. Use MPI_Allreduce to deliver the result to every rank."
  ]
 ],
 [
  [
   "Which inner loop reads adjacent elements of a[row * width + col]?",
   [
    "Vary col while row stays fixed",
    "Vary row while col stays fixed",
    "Either order gives the same addresses"
   ],
   "Incrementing col by one advances by one element."
  ],
  [
   "An empty vector executes v.reserve(100). What is v.size()?",
   [
    "0",
    "100",
    "It depends on the page size"
   ],
   "reserve changes capacity. resize and push_back can change size."
  ],
  [
   "A kernel reads only x from millions of objects containing x, y and z. What should you benchmark?",
   [
    "A contiguous array of x values",
    "Copying all objects before every iteration",
    "Doubling the number of fields"
   ],
   "Separate arrays can reduce unnecessary cache traffic. Measure the effect."
  ]
 ],
 [
  [
   "Which loop depends on the previous iteration's result?",
   [
    "a[i] = a[i-1] + b[i]",
    "a[i] = b[i] * 2 with distinct arrays",
    "a[i] = 0"
   ],
   "The previous iteration produces a[i-1]. Computing these iterations simultaneously requires an algorithm change."
  ],
  [
   "How do you check whether GCC vectorized a particular loop?",
   [
    "Read the -fopt-info-vec report for its source line",
    "Count the elements",
    "Check only that compilation succeeded"
   ],
   "The report connects the optimizer's decision to a source location."
  ],
  [
   "After processing complete groups of 8 in an array of 19 elements, how many remain?",
   [
    "3",
    "2",
    "0"
   ],
   "Two groups cover 16 elements. The tail contains indices 16, 17 and 18."
  ]
 ],
 [
  [
   "How should you compare the runtime of two implementations?",
   [
    "Use identical inputs and flags, repeat runs and verify results",
    "Run each once on different data",
    "Remove result handling only from the second"
   ],
   "Comparable conditions and repeated measurements help distinguish a change from noise."
  ],
  [
   "One function accounts for 70% of profile samples. What next?",
   [
    "Inspect its hot lines and test a hypothesis with a separate measurement",
    "Assume it took exactly 70 ms",
    "Remove the function without checking correctness"
   ],
   "The sample share points to where you should investigate. It does not explain the cause."
  ],
  [
   "What lets another developer reproduce a measured speedup?",
   [
    "Code revision, input, environment, commands and repeated measurements",
    "Only the percentage speedup",
    "Only the CPU name"
   ],
   "Tie the result to the code, conditions and measurement procedure."
  ]
 ]
];

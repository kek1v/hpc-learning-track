if(document.documentElement.lang==="en"){
const translations=[
 {
  "index": 0,
  "name": "C++",
  "skills": [
   "Choose an appropriate variable type",
   "Iterate over a std::vector",
   "Pass data by const reference"
  ],
  "lessons": [
   {
    "title": "Choosing numeric types",
    "explanation": "Start with a small calculation. Use int for whole numbers and double for numbers with a fractional part. In C++, the types of the operands determine how division works. If both operands are integers, division discards the fractional part before the result is stored.",
    "task": "Save the code as main.cpp. Build it with g++ -std=c++17 main.cpp -o mean and run ./mean on Linux. Remove static_cast<double>, rebuild, and compare the results.",
    "check": "What value does mean receive when you divide the int values 7 and 2?",
    "answer": "3. Integer division discards the fractional part. Assigning that result to a double cannot recover it."
   },
   {
    "title": "Loops and std::vector",
    "explanation": "A std::vector stores a sequence of elements. A range-based for loop visits each one. Declare your running total before the loop so it keeps its value between iterations.",
    "task": "Add a fourth measurement of 10. Print the sum and the mean, and check both by hand. Clear the vector and print a separate message for an empty dataset.",
    "check": "Why check times.empty() before calculating the mean?",
    "answer": "An empty vector has no measurements. The divisor times.size() is zero, so the mean is undefined."
   },
   {
    "title": "Functions and references",
    "explanation": "Separate the calculation from the output. A reference gives a function access to the original container without copying it. A const reference prevents the function from changing its elements through that parameter.",
    "task": "Place the function before main in the previous example and call sum(times). Test an empty vector, one negative element, and several positive elements.",
    "check": "What happens if the function takes its argument by value as std::vector<int> values?",
    "answer": "When you pass a named vector, the parameter holds a copy. For a large vector, this requires another allocation and copies the elements."
   },
   {
    "title": "Conditions and boundary values",
    "explanation": "Suppose a job queue accepts between 1 and 64 threads, inclusive. The && operator combines two comparisons. Write down the lower and upper bounds in words, then express each as a comparison. Use assert to test your predicate. The program stops at the first assertion that evaluates to false.",
    "task": "Save the code as limits.cpp. Run g++ -std=c++17 -Wall -Wextra limits.cpp -o limits && ./limits. Change the upper bound to 32 and update the checks for 31, 32, and 33. Temporarily replace <= with < and identify the assertion that catches the error.",
    "check": "For which value of n do n < 32 and n <= 32 return different results?",
    "answer": "Only for n = 32. Both tests accept 31 and both reject 33."
   },
   {
    "title": "Reading and validating input",
    "explanation": "The >> operator tries to read the next value as the requested type. You can test the resulting std::cin stream in an if statement. Failed parsing sets the stream's failure state. Separate format checks from range checks to report what went wrong.",
    "task": "Build the program. Use printf '8\\n' | ./workers and equivalent commands to pass 8, zero, and 100 in turn. Run echo $? immediately after each test and record all three exit codes. Add a separate input for the array size and validate its range in the same way.",
    "check": "What happens with the inputs zero and -4?",
    "answer": "For zero, >> cannot read an int and the program returns 1. The input -4 parses as an int but falls outside the allowed range, so the program returns 2."
   },
   {
    "title": "Indices and half-open ranges",
    "explanation": "To divide an array into blocks, describe each block as [first, last). The left endpoint is included and the right endpoint is one position past the block. Adjacent blocks then fit together and each block has length last - first. The function assumes first <= last <= v.size().",
    "task": "Add checks for the first element, the last element, and the entire vector. For every split point from 0 through 4, check that the left and right block sums add up to the full sum. Draw the block boundaries for a split at 3.",
    "check": "Which indices does the loop visit when first = 1 and last = 3?",
    "answer": "Indices 1 and 2. At i = 3, the condition i < last is false. The next block can start at index 3."
   },
   {
    "title": "Parsing a line of text",
    "explanation": "A log line often contains an operation name and a measurement. std::getline reads the whole line, including spaces between fields. Parse each line with its own std::istringstream so you can detect extra fields. This example uses space-separated fields. Quoted fields and commas require additional parsing rules.",
    "task": "Test four lines: \"sum 1.5\", \"sort 0\", \"sum x\", and \"sort 3 ms\". Expect two valid records and two error messages. Add the line number to each diagnostic. Save this input as a sample file.",
    "check": "Why create a new istringstream for each line?",
    "answer": "A parsing error affects just one record. The next getline reads a fresh line from std::cin, and its new istringstream starts with a clear stream state."
   },
   {
    "title": "Structs for benchmark results",
    "explanation": "A struct keeps the fields describing one measurement together. When you reorder a vector of structs, the label stays with the corresponding time. A function can read one record through a const reference while the caller retains ownership.",
    "task": "Add a third record {\"sum\", 4, 5.0}. Write a function that counts records for a given value of threads. Test 1, 3, and 4, then add a second measurement for 4 threads.",
    "check": "Why is sorting awkward when names, thread counts, and times are stored in three separate vectors?",
    "answer": "You have to apply the same permutation to all three vectors. Sorting a vector of Run moves each record's fields together."
   },
   {
    "title": "Ownership and object lifetime",
    "explanation": "A local object lives until execution leaves its scope. A function can create a vector and return it by value, giving the caller its own result. A reference to a local variable becomes dangling when the function returns. A const reference parameter lets a function read an existing vector during the call.",
    "task": "Predict the outcome of both checks before running the code. Replace auto second = first with auto& second = first, update the expected result, and explain the change. Test make_samples(0). Write down who owns the data in each version.",
    "check": "How should a function return a new vector created inside it?",
    "answer": "Return std::vector<int> by value. A reference to a local vector would become invalid as soon as the function returned."
   },
   {
    "title": "Missing values and std::optional",
    "explanation": "An empty dataset has no minimum. A numeric sentinel can accidentally equal a real measurement. std::optional<double> represents both possibilities explicitly: it contains a value or it is empty. After checking that a value is present, read it with *.",
    "task": "Write a similar function called slowest. Test an empty dataset, a single element, and two equal maximum values. In main, print \"no samples\" when there is no result.",
    "check": "How do the results differ for an empty dataset and for {0.0}?",
    "answer": "An empty dataset yields std::nullopt. For {0.0}, the optional contains the valid value 0.0 and testing for a value succeeds."
   },
   {
    "title": "Algorithms and lambda expressions",
    "explanation": "std::count_if traverses an iterator range and counts the elements for which a predicate returns true. A lambda with the capture [limit] keeps a copy of the threshold. Test a value equal to the threshold because < and <= give different answers there.",
    "task": "Write the same count with an ordinary loop. Compare the two implementations on an empty vector, on the original dataset, and with limit = 0. Use std::find_if to find the first value above the threshold. Check that the iterator differs from end() before reading the element.",
    "check": "Which values will be counted if you replace <= with <?",
    "answer": "With the original threshold of 2.5, only 1.0 and 2.0 pass. The value equal to the threshold drops out, giving a count of 2."
   },
   {
    "title": "Sorting and the median",
    "explanation": "An unusually slow run can noticeably shift the mean. The median comes from the middle of the sorted sample, making it useful for describing a typical run. For an even number of measurements, average the two middle values. Passing the vector by value gives you a working copy to sort.",
    "task": "Add tests for empty input and a single measurement. Calculate the mean and the median of {2, 2, 3, 3, 90}. Explain the difference in one sentence and verify that calling median preserves the original vector's order.",
    "check": "When median receives a named vector, where is it copied, and does std::sort require another copy of that vector?",
    "answer": "The parameter times already provides the working sequence. Passing a named vector copies it into times, and std::sort then rearranges that copy in place."
   },
   {
    "title": "Files and automatic cleanup",
    "explanation": "std::ifstream opens a file in its constructor and closes it when the object goes out of scope. First check whether the open succeeded. For a format with one integer per line, read and validate each whole line. This allows you to report a bad record's line number and distinguish empty input from a format error.",
    "task": "Test a file containing 5, 8, and 13 on separate lines. Then test an empty file and a line containing \"8 extra\". To test a missing file, run the program in a different, empty directory. Record the output and exit code for each run. Add a calculation of the maximum value.",
    "check": "How can you distinguish a valid empty file from a file that failed to open?",
    "answer": "For an empty file that opened successfully, if (!input) is false. The loop runs zero times and the program prints 0. If opening fails, the program executes return 1."
   },
   {
    "title": "Command-line arguments",
    "explanation": "The parameters of main let you process different files without editing the source. argc counts the program name as an argument. argv contains pointers to the argument strings, so check the count before indexing it. The shell passes a quoted path as a single argument.",
    "task": "Build linecount. Create a two-line file named \"trial times.txt\" and run ./linecount 'trial times.txt'. Try calling the program with no path and with two paths. Then add argv handling to the measurement analysis program from the previous lesson.",
    "check": "What is argc when you run ./linecount 'trial times.txt'?",
    "answer": "2. argv[0] holds the program name and argv[1] holds the entire path, including the space. The shell processes the quotation marks."
   },
   {
    "title": "Header files, implementation, and linking",
    "explanation": "In a project with several files, the compiler processes each implementation file separately. A header declares a function for its callers. The build must include the function definition so that the linker can resolve the call. Include your header in the implementation file as well so that the compiler can check the definition against its declaration.",
    "task": "Put the three snippets in the indicated files. Run g++ -std=c++17 -Wall -Wextra main.cpp stats.cpp -o stats && ./stats. Expect 5.5. Build again without stats.cpp and find the missing function's name in the diagnostic. Restore stats.cpp to the command.",
    "check": "Why can main.cpp compile to an object file without stats.cpp?",
    "answer": "The header supplies the function name and types. That is enough to produce an object file. The definition is needed when the executable is linked."
   },
   {
    "title": "Building a project with CMake",
    "explanation": "CMake describes build targets such as a numerical library and a command-line program. Configuration generates build files in a separate directory. The --build command invokes the selected build tool. Use target_link_libraries to express the program's dependency on the library.",
    "task": "Place CMakeLists.txt beside the files from the previous lesson. On Linux, run cmake -S . -B build, cmake --build build, and ./build/stats. Change the input numbers in main.cpp and repeat only the build step. Check the new output by hand.",
    "check": "Why is cmake --build build sufficient after you change the numbers in main.cpp?",
    "answer": "The target definitions are unchanged. The build system detects the modified source, recompiles the affected object file, and links the program again."
   },
   {
    "title": "Function contracts and tests with CTest",
    "explanation": "A test captures specific behavior that a function promises. For total, useful cases include an empty dataset, a single value, and two opposite values that cancel. The test executable returns a nonzero exit code on failure. CTest runs registered tests and reports their status.",
    "task": "Create tests.cpp. Copy the four CMake commands to the end of CMakeLists.txt, removing the // prefix. Configure and build the project, then run ctest --output-on-failure inside build. Temporarily change the initial sum to 1.0 and verify that the test catches it. Restore the working version.",
    "check": "Why can these tests compare double values exactly? How would you test 0.1 + 0.2?",
    "answer": "The example inputs and their expected sums are exactly representable in binary. For 0.1 + 0.2, use a tolerance appropriate to the scale, such as std::abs(actual - 0.3) < 1e-12."
   },
   {
    "title": "Debugging a logic error with GDB",
    "explanation": "A logic error can produce a result that is valid C++ but wrong for the task. Build a small example with -g -O0. Stop before the calculation and identify the operand types. Change one aspect of the experiment and try the same input again.",
    "task": "Build with g++ -std=c++17 -g -O0 debug.cpp -o debug. In gdb ./debug, run break mean, run, print sum, print count, print sum / count, and print (double)sum / count. Fix the function and add a test for 7 and 2. Decide what the program should do for count = 0 before testing that case.",
    "check": "Why doesn't declaring a double return type fix the original function?",
    "answer": "Both operands are int, so integer division evaluates 7 / 2 as 3. Convert sum to double before the division and the result is 3.5."
   },
   {
    "title": "Independent project: a benchmark analyzer",
    "explanation": "Build one tool that reads records, validates them, calculates statistics, and tests the results. Each input line must contain exactly two fields: a kernel name without spaces and a finite, nonnegative time in milliseconds. The first version analyzes measurements for one kernel per invocation. The second command-line argument supplies its name.",
    "task": "Implement the interface analyze FILE KERNEL from scratch. Test parsing one line first, then filtering by name, then the median. For \"sum -1\", \"sum nan\", and \"sum 1 extra\", report the line number and return a nonzero exit code. Print \"no samples\" if nothing matches. Register at least five tests with CTest. Finish the README in English with build commands and two examples. A day later, reimplement the median calculation from memory.",
    "check": "How can you prove that other kernels' measurements are excluded and that an invalid line in the middle of a file is detected?",
    "answer": "Mix records from two kernels with very different times and check all four output fields for the requested name. In a separate test, put a bad line between two valid ones. Expect a nonzero exit code and a diagnostic identifying line 2. Also test a dataset with no matching name."
   }
  ]
 },
 {
  "index": 1,
  "name": "Linux",
  "skills": [
   "Navigate directories",
   "Build a program in the terminal",
   "Capture and check program output"
  ],
  "lessons": [
   {
    "title": "The working directory",
    "explanation": "Commands run in the current working directory. pwd displays its full path, and ls lists its contents. A single dot refers to the current directory. Two dots refer to its parent.",
    "task": "Create the directory shown in the example. Save the program from the first lesson as main.cpp in src. Return to hpc-lab with cd .. and use ls src to locate the file.",
    "check": "What path can you use to refer to the file from hpc-lab?",
    "answer": "Use the relative path src/main.cpp."
   },
   {
    "title": "Compiling and running a program",
    "explanation": "The compiler turns source code into an executable. The -o flag sets the output name. The -Wall and -Wextra flags enable additional warnings. The ./ prefix tells the shell to look for the program in the current directory.",
    "task": "Build the program from hpc-lab. Temporarily remove a semicolon from the source, read the first diagnostic, and repair the line. Build again and confirm that compilation succeeds.",
    "check": "Why might ./build/mean still run after a failed build?",
    "answer": "An executable from a previous build may still be on disk. Join the build and run commands with && to run the program only if compilation succeeds."
   },
   {
    "title": "Output and exit codes",
    "explanation": "A process has separate streams for standard output and standard error. Redirection lets you save them separately. The shell stores the exit status of the most recent command in $?. Zero usually means success.",
    "task": "Save the program's output, check its exit status, and inspect both output files. Then run cat missing-file 2> errors.txt and immediately check the exit status with echo $?.",
    "check": "Which file receives the diagnostic that cat prints when the input file is missing?",
    "answer": "errors.txt. The 2> operator redirects standard error."
   },
   {
    "title": "Finding files and matching lines",
    "explanation": "Before editing a function, locate its declaration and the programs that call it. find selects files by name. grep can print matching lines along with filenames and line numbers. Quoting the filename pattern lets find interpret the pattern itself.",
    "task": "Predict the number of matching lines. Add a declaration to src/math.hpp, then repeat the search with both source and header extensions included. Record the path and line number of the implementation.",
    "check": "Before adding the header, how many files does find return and how many lines does grep print?",
    "answer": "Two files and three lines. To search both source and header files, pass --include='*.cpp' and --include='*.hpp' to grep."
   },
   {
    "title": "Using a pipeline to analyze a run log",
    "explanation": "One program run can produce hundreds of lines. The pipe operator | connects one command's standard output to the next command's standard input. Work through four lines by hand first, then check your result with the pipeline. Use sort -n for numeric sorting.",
    "task": "Find the minimum, maximum, and mean time for successful runs. Change all four status fields to fail and inspect what happens. Restore the records and add another successful measurement of 4.",
    "check": "What are the minimum and the mean after you add 4?",
    "answer": "The minimum is 4. The mean is (14 + 9 + 21 + 4) / 4 = 12. Exclude the record fail 3 from the calculation."
   },
   {
    "title": "Permissions and running a script",
    "explanation": "A file has separate read, write, and execute permissions for its owner, group, and everyone else. Running a script as ./run.sh requires execute permission and a valid interpreter line at the start of the file. With bash run.sh, Bash is already running and reads the script as input.",
    "task": "Compare the output of ls -l before and after chmod. Run chmod u-x run.sh, then compare ./run.sh with bash run.sh. Record the exact diagnostic from the first command. Restore the owner's execute permission.",
    "check": "What does u+x mean, and why does bash run.sh work after u-x?",
    "answer": "u+x grants execute permission to the file's owner. When you invoke Bash explicitly, Bash needs read access to the script. When you execute the script directly, the system checks its execute permission."
   },
   {
    "title": "Running and stopping a background process",
    "explanation": "A PID identifies a process. Putting & at the end of a command returns control to the shell immediately. The shell variable $! holds the PID of the most recent background process. Use wait with that PID to obtain the exit status for that specific run.",
    "task": "Run the whole example in Bash. Then start your own sleep 30 in the background, save its PID, stop it with kill \"$worker\", and call wait again. Compare the exit statuses. Use kill only with the PID you just saved.",
    "check": "Why read $? immediately after wait?",
    "answer": "Another command can change $?. If sleep finishes normally, its exit status is 0. If a signal terminates it, wait returns a nonzero status."
   },
   {
    "title": "Recording experiment conditions",
    "explanation": "Runtime depends on the machine, the processors available, and the compiler. Recording these details helps you reproduce a result and investigate discrepancies. nproc reports the number of processors available to the current process under its current limits.",
    "task": "Find the architecture, the number of available processors, and the compiler version. Add the command you used to build mean and the input size. Treat the file as instructions for yourself: could you reproduce the same setup tomorrow?",
    "check": "Is using the same CPU model enough to compare two runs?",
    "answer": "Also compare the available processor count, build flags, input data, and system load. These can differ even on machines with the same CPU model."
   },
   {
    "title": "Lab: verify a build with one command",
    "explanation": "Give a colleague a single command that builds an example, runs it, and checks its answer. Use the original main.cpp from the first lesson that prints 3.5. Run the script from the project root. Include the program's trailing newline in the expected output.",
    "task": "Save the script as verify.sh and run bash verify.sh. Change the expected value to 3.0. Check that diff shows both lines, PASS does not appear, and the exit code is nonzero. Restore the expected value and run the complete script twice.",
    "check": "How can you tell a build failure from a change in the numerical result by reading the script's output?",
    "answer": "For a build failure, g++ prints a diagnostic and diff never runs. If the result changed, g++ succeeds and diff shows the difference between the expected and actual output files."
   }
  ]
 },
 {
  "index": 2,
  "name": "Git",
  "skills": [
   "Write meaningful commits",
   "Work on a separate branch",
   "Prepare changes for code review"
  ],
  "lessons": [
   {
    "title": "Your first commit",
    "explanation": "Git stores snapshots of the files you choose. git add stages the current contents of a file. Before you commit, check that the snapshot includes your source files and leaves out build artifacts.",
    "task": "Run the commands in hpc-lab. If Git asks for your identity, set user.name and user.email with git config in this repository. Add build/ to .gitignore and commit that change separately.",
    "check": "Which command shows the changes staged for the next commit?",
    "answer": "git diff --cached."
   },
   {
    "title": "A branch for an experiment",
    "explanation": "A branch points to a commit in your history. Use a separate branch to modify a compute loop and compare it with the original. Run git branch --show-current to find the current branch name.",
    "task": "Note your starting branch. On the new branch, edit src/main.cpp to test runs == 0 before dividing, write a diagnostic to stderr and return 1 when the divisor is zero. Test runs = 2 and runs = 0, restore runs = 2, then stage and commit the change. Inspect the history with git log --oneline --all --graph.",
    "check": "How do you return to your starting branch after committing the experiment?",
    "answer": "Run git switch followed by the branch name. If you just switched from that branch, git switch - also works."
   },
   {
    "title": "Preparing a change for code review",
    "explanation": "A reviewer needs to know what the change does, how to test it and which result to expect. Comparing your experimental branch with the common ancestor shows what you changed during the experiment.",
    "task": "Start on experiment/sum after committing the change. Run the commands and write a short description in English. Explain the bug, the input you tested and the result you saw after the fix.",
    "check": "What do the three dots in git diff HEAD...experiment/sum mean?",
    "answer": "Git compares the merge base of the two branches with the tip of experiment/sum. The diff shows the changes on the experimental branch."
   },
   {
    "title": "Three versions of one file",
    "explanation": "Your working tree contains your latest edits. The index holds the version staged for the next commit. HEAD points to the current commit. A file can have both staged and unstaged changes.",
    "task": "Use your practice repository. Before inspecting the diff, predict which lines the next commit will contain. Run git commit -m \"Record input size\" and compare git show HEAD:experiment.txt with cat experiment.txt. Commit the remaining line separately.",
    "check": "What will a colleague see in the first of the two new snapshots?",
    "answer": "The file will contain baseline and input=1000. You added threads=2 after git add, so that line stays in the working tree until you stage it."
   },
   {
    "title": "Tracing a parameter through history",
    "explanation": "A small change to a setting can produce an incorrect result. git log -p shows commits with their patches. The -S option finds commits that changed the number of occurrences of a particular string. Use it to trace an experimental parameter.",
    "task": "Using the history from the previous lesson, find the commit that introduced threads=2. Copy its short ID and inspect it with git show. Also find the commit that first set input to 1000.",
    "check": "Why do git blame and git log -S give different information?",
    "answer": "git blame attributes each line in the current file to the last commit that touched it. git log -S follows changes in the number of occurrences of a string throughout history, including values that were later removed."
   },
   {
    "title": "Merging conflicting settings",
    "explanation": "When two branches change the same line in different ways, Git asks you to resolve the conflict. Practice in a new repository in a separate directory. Configure your Git author name and email for this exercise.",
    "task": "Open settings.txt, read both versions between the conflict markers and replace them with a single line containing threads=4. Check it with cat settings.txt, then run git add settings.txt and git commit -m \"Merge thread settings\". Inspect the history graph.",
    "check": "How can you verify that the commit joins both lines of history?",
    "answer": "git show --no-patch --format=%P HEAD prints the IDs of both parents. After the commit, git status confirms that the merge is complete."
   },
   {
    "title": "Reverting an incorrect commit",
    "explanation": "git revert records the inverse of a change in a new commit. The history still shows where the incorrect result came from. Start on a clean practice branch and add a deliberately incorrect setting in a new file.",
    "task": "Write down the ID of the incorrect commit before reverting it. After the revert, check that bad-setting.txt is gone and run git show with the original ID. Use the history to explain which two operations returned the files to their original state.",
    "check": "Why does the incorrect commit still appear in git log?",
    "answer": "git revert adds a correction on top of the existing history. The original commit is an ancestor of the new commit, so you can still inspect it and discuss the change."
   },
   {
    "title": "Practicing collaboration locally",
    "explanation": "You can practice sharing commits between two working copies on one computer. A bare repository holds their shared history. The two working copies represent two contributors. Run the commands from a new, empty directory on Linux.",
    "task": "In bob, append a line containing optimized, commit it and run git push. In alice, run git fetch origin. Compare cat notes.txt with git show origin/main:notes.txt. Then run git merge --ff-only origin/main and compare them again.",
    "check": "When does optimized appear in the working file in alice?",
    "answer": "After git merge --ff-only. git fetch updates the local remote-tracking branches. In this example, the branch in alice can advance directly to the fetched commit without a separate merge commit."
   },
   {
    "title": "Lab: compare two versions of an experiment",
    "explanation": "To compare compute kernels, build the old and new versions side by side. git worktree creates another working tree with shared history. A separate build directory in each tree keeps compilation artifacts apart.",
    "task": "Start in a repository where HEAD contains the source and a passing verify.sh. Create the second working tree. In the main tree, change the computation while preserving its result, verify it, and commit it separately. Run bash verify.sh in both trees. For each one, record git rev-parse --short HEAD, the input, output and build commands. Before running git worktree remove ../hpc-baseline, inspect the extra tree and its git status --short.",
    "check": "Why create the second working tree before committing the change?",
    "answer": "It stays at the original commit while the main branch advances. Both versions are available at once, so you can rebuild and compare them independently."
   }
  ]
 },
 {
  "index": 3,
  "name": "Multithreading",
  "skills": [
   "Start a std::thread",
   "Partition data between threads",
   "Synchronize access to a shared counter"
  ],
  "lessons": [
   {
    "title": "Your first std::thread",
    "explanation": "Threads in a process share memory. std::thread starts a function, and join waits for it to finish. On Linux, compile the example with g++ -std=c++17 -pthread main.cpp -o threads.",
    "task": "Run the example. Replace the assignment with a computation that sums the numbers from 1 through 100. Check that the result is 5050.",
    "check": "Why can the main thread safely read value after join?",
    "answer": "Completion of the worker thread synchronizes with the return from join. The worker's write happens before the main thread's read."
   },
   {
    "title": "Splitting a range",
    "explanation": "Divide the data into nonoverlapping ranges. Have each thread write its own partial sum, then combine the results after joining both threads.",
    "task": "Replace the body of main from the previous example. Move the boundary from 50 to 37 so that every number belongs to exactly one range.",
    "check": "What will the check report if both threads include 37 in their sums?",
    "answer": "5087 instead of 5050. The boundary element was counted twice."
   },
   {
    "title": "Protecting shared state",
    "explanation": "Incrementing an ordinary int with ++ involves a read and a write. Protect the operation with one shared std::mutex. A std::lock_guard acquires the mutex when constructed and releases it at the end of its scope.",
    "task": "Add #include <mutex> to the thread example and insert the snippet in main. Verify that the result is 2000. Add a third worker and join all three before printing. Expect 3000.",
    "check": "How can you reduce the number of accesses to the shared counter?",
    "answer": "Count locally in each thread and combine the partial results after join."
   },
   {
    "title": "Capturing parameters in a worker thread",
    "explanation": "A lambda can capture a value or hold a reference to an object. When starting workers inside a loop, copy each task's index. A worker might start after the loop counter has already changed. Here each worker writes to its own element of a preallocated array. Compile this module's examples with g++ -std=c++17 -pthread main.cpp -o app.",
    "task": "Predict the four numbers before running the program. Replace the square with 2*i+1 and check the output. Explain who owns the array and why main waits until after join to read it.",
    "check": "What makes writing to out safe?",
    "answer": "Each thread gets its own copy of i and writes to a separate element of an ordinary int array. The array outlives all the workers. After join, the main thread can see the values they wrote."
   },
   {
    "title": "Counting completed tasks",
    "explanation": "Incrementing an ordinary shared number with ++ reads, modifies and writes it. An atomic counter makes this one indivisible update. The standard std::atomic operations with their default memory ordering are sufficient for this single counter.",
    "task": "Verify that ten runs each print 20000. Rewrite the function so each thread counts locally and adds its total with a single fetch_add. Compare how many times each version accesses the shared variable.",
    "check": "Is finished.store(finished.load()+1) equivalent to ++finished when threads run concurrently?",
    "answer": "No. Each load and store is atomic, but another thread can read the same old value between them. Both fetch_add and ++ perform an indivisible read-modify-write operation."
   },
   {
    "title": "Returning a result with std::future",
    "explanation": "When a task returns one value, std::async delivers it through a future. The std::launch::async policy starts the task asynchronously. get waits for completion and returns its value or propagates the task's exception to the caller.",
    "task": "Test 7 and -1 as inputs. Then create separate tasks for 3 and 4, keeping both futures before calling get. Print the sum of the results and check that it is 25.",
    "check": "Where does main receive the exception for -1?",
    "answer": "result.get() propagates the exception from the asynchronous task. The catch block can then report that the input violated the task's precondition."
   },
   {
    "title": "Waiting for a result without polling",
    "explanation": "std::condition_variable lets a thread sleep while it waits for a change of state. The thread waits using std::unique_lock. wait releases the mutex while waiting, then reacquires it and checks the predicate. The variables ready and value hold the state.",
    "task": "Check that the result is 42. Change the producer to compute the sum from 1 through 100 and publish it under the same mutex. Expect 5050. Sketch two timelines, one where the reader waits first and one where the producer finishes first.",
    "check": "What happens if notify_one runs before wait?",
    "answer": "The reader acquires the mutex and observes ready == true. The predicate overload of wait lets it continue immediately because the shared flag records that the result is ready."
   },
   {
    "title": "Locking two resources for one operation",
    "explanation": "A transfer between accounts must protect updates to both balances. In C++17, std::scoped_lock can acquire several distinct mutexes with a deadlock avoidance algorithm. The accounts in this example are distinct and the starting balances cover all transfers.",
    "task": "Calculate the final balances by hand, run the program and add a check for the combined balance. Handle transfers to the same account by returning early when &from == &to, before locking. Add a test that the balance stays the same.",
    "check": "What can go wrong if two opposite transfers each lock from.m before to.m?",
    "answer": "One thread can hold the first mutex and wait for the second while the other holds the second and waits for the first. The correct final balances in the original example are 930 and 1070."
   },
   {
    "title": "Lab: build a frequency histogram",
    "explanation": "Write a function that counts occurrences of each value from 0 to 3. With one shared set of counters, threads could write to the same counter. Give each thread its own array of four counters and add the arrays after join. Start with the reference implementation below.",
    "task": "Write main and a parallel version using two threads. For {0,1,0,3,2,0,3}, expect {3,1,1,2}. Also test empty input, a single element and 10001 repetitions of one category. Compare the entire output array with reference for each case. Assume the input contains only values from 0 to 3.",
    "check": "Is checking that the four counts add up to the input length sufficient?",
    "answer": "Swapping two counts would preserve the total. Compare each category with the reference to catch an incorrect distribution. For an odd input size, check that the partition boundary does not skip the last element."
   }
  ]
 },
 {
  "index": 4,
  "name": "OpenMP",
  "skills": [
   "Distribute loop iterations",
   "Use reduction",
   "Measure scaling"
  ],
  "lessons": [
   {
    "title": "A parallel loop",
    "explanation": "OpenMP distributes loop iterations among threads. First check that each iteration writes to its own element. GCC enables OpenMP with -fopenmp.",
    "task": "Build with g++ -O2 -fopenmp main.cpp -o loop. Run OMP_NUM_THREADS=1 ./loop and OMP_NUM_THREADS=4 ./loop. Check the last element.",
    "check": "Why can different threads fill values independently?",
    "answer": "The vector already has its final size. Each index is written by one iteration, and its computation does not read neighboring elements."
   },
   {
    "title": "Summing with reduction",
    "explanation": "In a reduction, each participant accumulates a partial result. OpenMP combines the partial values with the specified operation. This lets a parallel loop compute a sum safely.",
    "task": "Replace the body of main. Compare the results for 1, 2 and 4 threads with 1000000LL * 1000001 / 2.",
    "check": "Why use long long here?",
    "answer": "The sum is 500000500000, which exceeds the range of a typical 32-bit int."
   },
   {
    "title": "Measuring speedup",
    "explanation": "Speedup is the single-thread runtime divided by the runtime with multiple threads. Use a large enough problem, identical compiler flags and several runs for each configuration.",
    "task": "In the previous lesson's program, set n = 100000000LL and use long long for the loop index and sum. Check the result against n*(n+1)/2. Build with -O2 -fopenmp and name the executable loop. Compare median times for 1, 2 and 4 threads. If the timer lacks resolution, try n = 500000000LL.",
    "check": "What is the speedup if the median runtimes with one and four threads are 1.2 and 0.4 seconds?",
    "answer": "A factor of three. 1.2 / 0.4 = 3."
   },
   {
    "title": "Which thread owns a variable?",
    "explanation": "default(none) requires explicit data-sharing attributes for many variables in a parallel region. An array marked shared belongs to the whole team. A variable declared inside the block is created separately on each entry. The OpenMP loop index is already private. Compile these examples with g++ -std=c++17 -O2 -fopenmp main.cpp -o app.",
    "task": "Compare the output with OMP_NUM_THREADS set to 1 and 4. Remove firstprivate(scale) and read the compiler diagnostic. Make the program compile again with shared(scale), keeping scale read-only in the loop.",
    "check": "Why do both corrected versions produce the same result?",
    "answer": "firstprivate gives each thread a copy initialized to 3. With shared, all threads read the same variable with value 3. No thread modifies it."
   },
   {
    "title": "Distributing work with schedule",
    "explanation": "With schedule(static,1), chunks of one iteration are assigned round-robin. With dynamic scheduling, threads request the next chunk when they become available. Record the owner of each iteration in an array and print it after the loop to inspect the assignment.",
    "task": "Run OMP_DYNAMIC=false OMP_NUM_THREADS=3 OMP_SCHEDULE='static,1' ./app. If the team has three threads, predict all 12 thread numbers. Repeat with 'static,2' and 'dynamic,1'. Give two reasons why dynamic scheduling might speed up or slow down a loop whose iterations take different amounts of time.",
    "check": "How are 12 iterations assigned with static,2 and a team of three threads?",
    "answer": "0 0 1 1 2 2 0 0 1 1 2 2. With dynamic scheduling the assignment depends on when threads finish, and distributing chunks adds scheduling overhead."
   },
   {
    "title": "Two phases and a barrier",
    "explanation": "Two omp for directives inside a single parallel region reuse the same team. By default the first loop ends with a barrier. All writes from phase one finish before phase two reads them. This matters when an iteration reads an index written by another thread.",
    "task": "Work out the first and last elements by hand. Check the whole array with 1, 2 and 4 threads. Draw the dependency from out[7] to the two elements of data. If you add nowait to the first for directive, identify where to put an explicit omp barrier.",
    "check": "Does a successful trial run justify removing the first barrier?",
    "answer": "A thread could enter phase two before another thread updates a neighboring element. The two phases need synchronization. The expected values of out[0] and out[7] are 3 and 9."
   },
   {
    "title": "A two-dimensional loop with collapse",
    "explanation": "If an array has few rows and many columns, distributing the rows alone may leave threads idle. collapse(2) combines the iteration spaces of two nested loops. Here the bounds are constant and each index pair writes a separate element.",
    "task": "Change the dimensions to 3×5. Compare every element with the sequential version and check the four corners. Add a second array recording omp_get_thread_num() from omp.h for each cell. Compare the ownership maps with and without collapse.",
    "check": "How many independent iterations can OpenMP distribute for a 3×5 matrix with collapse(2)?",
    "answer": "Fifteen index pairs. Distributing just the outer loop gives the scheduler three iterations, and the thread assigned to each row runs its inner loop."
   },
   {
    "title": "Independent tasks and taskwait",
    "explanation": "omp task defines a unit of work that a team thread can execute. Here single assigns task creation to one team member. Each task writes to its own variable. taskwait waits for the current task's previously generated immediate child tasks.",
    "task": "Add a third task to square 5. Wait for all three tasks before summing their results. Verify that one and four threads both give 50. Consider what would happen if each thread created the same tasks instead of using a single creator.",
    "check": "Does creating three tasks guarantee that three threads execute them at once?",
    "answer": "The OpenMP runtime schedules the tasks. They can also complete correctly on a single thread. For tiny multiplications the cost of creating tasks usually exceeds the cost of the calculation."
   },
   {
    "title": "Lab: matrix-vector multiplication",
    "explanation": "The matrix is stored in row-major order in one vector. Compute the dot product of each row with the input vector. Each row owns one output element. The sequential reference below assumes that A has rows*cols elements and x has cols elements.",
    "task": "Write a second function that distributes rows with omp parallel for and uses a local sum. For A={1,2,3,4,5,6}, x={2,1,0}, rows=2 and cols=3, expect {4,13}. Test zero rows and a one-row matrix. On a 1024×1024 matrix, compare five runs each with 1, 2 and 4 threads, excluding input generation. Record the results, build flags and median times.",
    "check": "Why would simply adding collapse(2) to the original function cause a problem?",
    "answer": "Several threads could update y[r] for the same row at once. Distributing rows keeps every contribution to one output element with a single thread. Allow for floating-point rounding when comparing results."
   }
  ]
 },
 {
  "index": 5,
  "name": "MPI",
  "skills": [
   "Distinguish a rank from the size of its communicator",
   "Send a message between processes",
   "Combine results with MPI_Reduce"
  ],
  "lessons": [
   {
    "title": "Processes and ranks",
    "explanation": "MPI runs multiple processes, each with its own address space. A rank identifies a process within a communicator. You can do this lab on one computer with Open MPI installed.",
    "task": "Build with mpic++ main.cpp -o ranks and run mpirun -np 2 ./ranks. Identify each process's rank and note the order of the output lines.",
    "check": "What value of size will both processes see when you run with -np 2?",
    "answer": "Both see 2. Their ranks are 0 and 1. The output lines may appear in a different order on each run."
   },
   {
    "title": "Sending and receiving",
    "explanation": "MPI_Send sends data to a destination process. MPI_Recv receives a message matching the specified source, tag and communicator. The element count and type must fit the buffer.",
    "task": "Insert the code before MPI_Finalize in the previous lesson. Run with two processes and check that the receiver gets 42. Change the tag in both calls and run again.",
    "check": "Which argument tells MPI_Recv where to expect the message from in this example?",
    "answer": "The 0 after MPI_INT specifies the sender's rank. The next number, 7, is the message tag."
   },
   {
    "title": "Summing across ranks",
    "explanation": "All processes in the communicator participate in MPI_Reduce and call collective operations in the same order. MPI_SUM adds their contributions and places the total in the root process's output buffer.",
    "task": "Replace the point-to-point exchange with this snippet. Run with two processes first. If you have four execution slots, run with four processes and compare the output with your own calculation.",
    "check": "What sum does the root receive with four processes?",
    "answer": "10. The processes contribute 1, 2, 3 and 4."
   },
   {
    "title": "Broadcasting a parameter",
    "explanation": "The root reads the settings once. MPI_Bcast copies a value into a local variable on every process. Use the program from the ranks lesson and insert each snippet between MPI_Comm_size and MPI_Finalize. Every process must call the collectives in the same order.",
    "task": "Run with one process and then two. Check that steps is 7 on every rank. Change the parameter only on the root and write down the output you expect before running again.",
    "check": "If the root changes its local value after MPI_Bcast returns, what happens to the second process's variable?",
    "answer": "It keeps the value it received. Sharing the update takes another communication operation."
   },
   {
    "title": "Partitioning a range with a remainder",
    "explanation": "Divide N consecutive indices among P workers. Each worker gets the integer quotient N/P, and the first N%P workers get one extra element each. Every block starts where the previous block ends.",
    "task": "Place the header at the top of the file. Work out the ranges for N=10 and P=3 on paper, then run with the processes available to you. For N=1 and P=2, one range should be empty. Check that every index appears exactly once.",
    "check": "Which half-open ranges do the three ranks receive when N=10?",
    "answer": "[0,4), [4,7), [7,10). Their lengths are 4, 3 and 3."
   },
   {
    "title": "Distributing data with MPI_Scatterv",
    "explanation": "This time, only the root starts with the input array. MPI_Scatterv lets each recipient receive a different number of elements. Here displs gives offsets in units of MPI_INT elements. Each rank allocates its receive buffer to fit its own chunk.",
    "task": "Include <vector>. Print the contents of each chunk alongside its rank. With two processes, expect [1,2,3,4] and [5,6,7]. Sum each chunk locally and reduce the local sums to the root. The total should be 28.",
    "check": "What are counts and displs for three processes?",
    "answer": "counts = [3,2,2] and displs = [0,3,5]. The last rank receives 6 and 7."
   },
   {
    "title": "Exchanging data around a ring",
    "explanation": "Each rank sends a value to its right-hand neighbor and receives one from its left-hand neighbor. MPI_Sendrecv handles both operations in one call. Separate send and receive variables preserve the original value until the transfer finishes.",
    "task": "Draw a ring of three ranks and label the messages. Run with one rank and then two. With two ranks, expect 0: 11 and 1: 10. Reverse the direction and predict the output for three ranks.",
    "check": "With three ranks and the original direction, what does rank 0 receive?",
    "answer": "It receives 12 from rank 2. The modulo operation connects the two ends of the chain."
   },
   {
    "title": "Nonblocking communication and buffer lifetime",
    "explanation": "MPI_Irecv and MPI_Isend return requests. While a request is pending, leave the receive buffer untouched and keep the send buffer's contents unchanged. Independent local work between initiating the communication and waiting for completion may overlap with the transfer. Measure the effect.",
    "task": "Write down the sequence of operations for two ranks. Predict the triples of numbers, then run the code. After MPI_Waitall, change outgoing and repeat the exchange with a second tag. Check that the new value arrives.",
    "check": "When can you safely read incoming and reuse outgoing?",
    "answer": "Once MPI_Waitall returns successfully, both local requests have completed."
   },
   {
    "title": "Lab: Compute a global mean",
    "explanation": "Chunks of different sizes need different weights when combining their means. Reduce the sum of the values and the total element count, then divide once. MPI_Allreduce returns the result on every rank, so all processes can continue with the same parameter.",
    "task": "Combine this snippet with the MPI_Scatterv example. For [1,2,3,4,5,6,7], check that the mean is 4.00 with one rank and with two. Try a single value of 9 with two ranks. For empty input, print a message explaining that the mean is undefined.",
    "check": "What goes wrong if you average the local means for [2,4,12], split into [2,4] and [12]?",
    "answer": "You get (3+12)/2 = 7.5. The global mean is (2+4+12)/3 = 6."
   }
  ]
 },
 {
  "index": 6,
  "name": "Memory optimization",
  "skills": [
   "Predict the memory access order",
   "Plan std::vector capacity",
   "Choose a layout for data fields"
  ],
  "lessons": [
   {
    "title": "Data locality",
    "explanation": "In a flat array indexed by row * cols + col, adjacent columns in the same row occupy consecutive addresses. Sequential reads help reuse data that is already in the cache.",
    "task": "Draw a 2 × 3 matrix and list the indices in the order they are read. Swap the loops and repeat. Check that both versions visit each index exactly once.",
    "check": "In what order are indices read when traversing a 2 × 3 matrix by column?",
    "answer": "0, 3, 1, 4, 2, 5."
   },
   {
    "title": "Size and capacity",
    "explanation": "A growing std::vector may allocate a new buffer. reserve sets aside capacity in advance. size tells you how many elements exist. Use resize or push_back to create elements.",
    "task": "Include <vector> and <iostream> and insert the snippet in main. Print size and capacity immediately after reserve and again after filling the vector. Repeat without reserve.",
    "check": "Can you write data[0] = 1 immediately after calling reserve on an empty vector?",
    "answer": "No. The vector still has size zero. Use push_back to add an element or resize to change its size first."
   },
   {
    "title": "Field layout in memory",
    "explanation": "If a hot loop uses only the x coordinates, keeping x in its own array places the required values next to each other. An array of structures is convenient when successive operations use all the fields of a single particle.",
    "task": "Insert the snippet in main from the previous lesson. Compare the sums and use sizeof(Particle) and sizeof(double) to calculate the byte distance between neighboring x values.",
    "check": "What stride do you expect between adjacent x values in xs?",
    "answer": "sizeof(double) bytes. In points, the stride is sizeof(Particle)."
   },
   {
    "title": "Working set size in bytes",
    "explanation": "The working set is the data a section of code actively uses. Its size helps you choose a useful range of inputs for a benchmark. Calculate the byte count first, then convert to KiB or MiB by dividing by powers of 1024.",
    "task": "Three arrays hold the two inputs and the output of an elementwise addition. Print bytes for n=1024 and n=1048576. With four-byte elements, expect 12 KiB and 12 MiB. Compare with a single array of the same length.",
    "check": "How many MiB do two arrays of 262144 eight-byte elements each occupy?",
    "answer": "4 MiB. The byte count is 2 × 262144 × 8 = 4194304."
   },
   {
    "title": "Access stride and useful bytes",
    "explanation": "When you read elements several positions apart, some neighboring values loaded into cache go unused. The effect of the stride varies with the hardware and whether the data fits in cache. Compare time per visited element.",
    "task": "Include <vector> and <cstddef>. For values from 0 through 15, verify sums of 120, 56 and 24 with strides of 1, 2 and 4. Time a large array and divide by the number of elements read. Accept only positive values of stride.",
    "check": "How many elements does a stride of 4 visit in an array of length 17?",
    "answer": "Five, at indices 0, 4, 8, 12 and 16."
   },
   {
    "title": "Tiled matrix transpose",
    "explanation": "A transpose reads an element and writes it to the position with its row and column indices swapped. Tiling limits the region the program visits before moving on. Tiles at the edges may be smaller.",
    "task": "Allocate separate in and out buffers of length rows*cols and include <algorithm>. For a 2×3 matrix containing 1 through 6 and block=2, check that the output is [1,4,2,5,3,6]. Compare against a reference for a 7×5 matrix with block=3. Accept only positive values of block.",
    "check": "Why does the output index multiply c by rows?",
    "answer": "The transposed matrix has cols rows and rows columns. Each output row occupies rows elements."
   },
   {
    "title": "Loop fusion",
    "explanation": "When one pass produces a temporary value for the next pass, you can sometimes eliminate the intermediate write. Trace each element's dependencies first. Keep the original version and compare every output value.",
    "task": "Prepare four int vectors of equal length and use [-2,0,3] as the input. Check both versions against [-3,1,7]. Make a table of reads and writes per element for each version. Repeat with a large array of bounded values.",
    "check": "Which buffer can you remove entirely when using the new loop?",
    "answer": "You can remove temp if nothing else needs its contents. For each i, the doubled value goes straight into the addition."
   },
   {
    "title": "Reusing a scratch buffer",
    "explanation": "A vector allocated by the caller can retain its storage across repeated calls. resize changes the number of accessible elements. Shrinking the vector preserves its capacity, so growing it again within that capacity needs no new allocation.",
    "task": "Create a separate out vector and pass it to successive calls on [2,5,9], [], and [1,1]. Check for [3,4], [], and [0]. Print size and capacity after each call. Compare a series of calls against a version that creates a fresh temporary vector each time.",
    "check": "Why must input and out refer to different vectors in this function?",
    "answer": "Both arguments refer to the same vector. For nonempty input, resize removes its final input element before any differences are computed, so the loop processes a shortened sequence."
   },
   {
    "title": "Lab: Measure effective bandwidth",
    "explanation": "Divide the number of bytes the algorithm logically processes by elapsed time to get effective bandwidth. When adding two arrays into a third, count two reads and one write per element. Actual hardware traffic also depends on the cache and its write policy.",
    "task": "Implement out[i]=a[i]+b[i]. First verify [1,2]+[3,4]=[4,6]. For three input sizes, use steady_clock to measure median runtime and report bandwidth in GB/s. Initialize the arrays before timing and check the result afterward. Increase n if the measurements are too short.",
    "check": "What bandwidth do you expect for n=1000000, eight-byte double values and an elapsed time of 0.004 seconds?",
    "answer": "24 million bytes in 0.004 seconds gives 6 GB/s. To report GiB/s, divide bytes per second by 2^30."
   }
  ]
 },
 {
  "index": 7,
  "name": "SIMD",
  "skills": [
   "Identify independent iterations",
   "Read a vectorization report",
   "Check the tail of a range"
  ],
  "lessons": [
   {
    "title": "Independent computations",
    "explanation": "A SIMD instruction performs the same operation on several elements at once. Vectorization is simpler when each output element depends only on inputs from the same iteration.",
    "task": "Save the function in scale.cpp. Write a main that calls it on the array {1, 2, 3, 4, 5} with a scale factor of 2. Check all five results.",
    "check": "Why can the iterations of scale be grouped together?",
    "answer": "Each iteration reads and updates its own element. It can finish independently of neighboring iterations."
   },
   {
    "title": "Reading a GCC report",
    "explanation": "Start by checking whether the compiler vectorized the loop. GCC's optimization report links its decision to a source line. The output depends on the GCC version and the target processor.",
    "task": "Find the entries for the loop in scale. Record the word vectorized or the reason GCC skipped the loop. Compare with a separate loop that adds the updated previous value to each element.",
    "check": "Why are short timing measurements alone insufficient to confirm vectorization?",
    "answer": "Caching, clock frequency and other optimizations affect runtime. A compiler report or disassembly lets you inspect the loop itself."
   },
   {
    "title": "Handling the tail",
    "explanation": "When a loop handles elements in blocks, a length that is not a multiple of the block size leaves a tail. Process those elements separately. The example illustrates block boundaries. Inspect the generated code to find which SIMD instructions the compiler actually chose.",
    "task": "Insert the snippet into scale and test lengths 0, 1, 3, 4, 5 and 9. After each call, compare every output with the original simple implementation.",
    "check": "Which indices will the final loop process for n = 9?",
    "answer": "Only index 8. The first two blocks cover indices 0 through 7."
   },
   {
    "title": "Calculating vector width",
    "explanation": "A fixed-width SIMD register holds multiple elements of the same type. Divide the register width by the element width to get the lane count. This is the maximum number of those elements one such instruction can process. The compiler chooses among available instructions and may choose a narrower width.",
    "task": "For 128-bit and 256-bit registers, calculate the lane counts for 32-bit and 64-bit elements. Then split 19 float values into full 256-bit groups and a tail. Check the result against an index loop.",
    "check": "How many full 256-bit groups and tail elements do you get for 19 double values?",
    "answer": "Four full groups of four elements, plus three tail elements."
   },
   {
    "title": "Overlapping ranges",
    "explanation": "Two pointers can refer to parts of the same array. A write in one iteration can then change a value that the next iteration will read. A vectorizer may emit a runtime overlap check and select the appropriate version of the loop.",
    "task": "Place the call in main. Write down the contents of a after each iteration. Repeat with a separate dst buffer and input [5,0,0]. Explain the difference. Compile the function with optimization enabled and inspect the report.",
    "check": "What three destination values will the two runs print?",
    "answer": "With the shifted range inside a, the result is 6,7,8. With separate buffers, it is 6,1,1. The order of reads matters when the ranges overlap."
   },
   {
    "title": "Conditions inside a vector loop",
    "explanation": "An independent condition for each element can sometimes be implemented as a masked selection. The vectorizer estimates the cost of this transformation. Keep the condition simple in the source and inspect the compiler's report for the loop.",
    "task": "Use separate arrays to check input [-3,2,0,7,-1] against output [0,2,0,7,0]. Try an all-negative input and an all-positive input. Find the line in the GCC or Clang report that explains the compiler's decision.",
    "check": "Does the decision for output[3] depend on the branch taken for output[2]?",
    "answer": "With separate arrays, each decision depends only on the corresponding input[i]. The iterations can be grouped together."
   },
   {
    "title": "Sums and rounding order",
    "explanation": "Each floating-point addition rounds its result. Regrouping additions in a parallel reduction can change the answer. Record an acceptable error tolerance for your problem and check it on data with different magnitudes.",
    "task": "Print first and second using a normal build without fast-math. On a typical IEEE binary32 implementation, expect 1 and 0. Repeat with double and record the result. Compute a reference array sum in double and compare it with elementwise accumulation in float.",
    "check": "Why does adding 1 disappear when evaluating b+c in float?",
    "answer": "Around one hundred million, adjacent binary32 values are more than one unit apart. With the usual rounding mode, b+c rounds back to b."
   },
   {
    "title": "Clang vectorization diagnostics",
    "explanation": "Clang reports successful optimizations, missed opportunities and analysis details separately. The optimizer version and target architecture affect the result. Look for a remark that gives a source line and explains the decision.",
    "task": "In loops.cpp, put positive alongside another function that replaces a[i] with a[i]+a[i-1] from left to right, starting at i=1. Save the messages for each loop. Trace the dependency in the second loop by hand on [1,1,1,1].",
    "check": "What values does the second loop produce, and why would reading all the original neighbors simultaneously give a different result?",
    "answer": "Expect [1,2,3,4]. Each iteration uses the accumulated sum on its left. Reading all the original neighbors at once gives [1,2,2,2]."
   },
   {
    "title": "Lab: Compute a dot product",
    "explanation": "A dot product combines elementwise multiplication with a reduction. Start with small integers so you can check the result exactly. Then investigate the vectorizer's decision separately from the effect of input size.",
    "task": "Check that the vector lengths match before the call. Test empty vectors (0), [1,2,3] with [4,-1,2] (8), and seven twos with seven threes (42). Build with GCC -O3, then separately with -O3 -fno-tree-loop-vectorize -fno-tree-slp-vectorize. Compare the results, the optimizer reports and the median runtime on a large input.",
    "check": "Why convert a[i] before multiplication when sum already has type long long?",
    "answer": "Without conversion, the multiplication takes place in int. Its intermediate result can overflow int before it is added to sum. The entire sum must also fit in long long."
   }
  ]
 },
 {
  "index": 8,
  "name": "Profiling",
  "skills": [
   "Record a baseline runtime",
   "Find hot functions",
   "Document an experiment for a portfolio"
  ],
  "lessons": [
   {
    "title": "Reproducible timing",
    "explanation": "Use the same inputs and build settings when comparing runs. steady_clock measures elapsed time with a monotonic clock. Create the input before starting the timer and print the result afterward so that the computation has an observable effect.",
    "task": "Take sum_rows from the data locality lesson. Add <chrono>, <iostream> and a main containing the snippet. Build with -O2, run five times, and record the median, input size and compiler version.",
    "check": "Why prepare the data before start?",
    "answer": "This measures the time spent traversing the array. To measure end-to-end latency as well, include input preparation in a separate measurement."
   },
   {
    "title": "Finding hot functions with perf",
    "explanation": "A sampling profiler periodically records where a program is executing. A frequent appearance makes a function worth investigating. For this exercise on Linux, you need perf installed and permission to access the profiling counters.",
    "task": "Profile the matrix program. If you get too few samples, increase the amount of useful work. Record the name of a function with a large share of the samples. If perf is unavailable, use steady_clock to compare the two traversal orders.",
    "check": "What does a large share of samples inside a function tell you?",
    "answer": "The profiler often found the program executing there during this run. Use a separate experiment to determine what accounts for the cost."
   },
   {
    "title": "Writing a portfolio report",
    "explanation": "Build a small project that another developer can reproduce. Compare matrix traversal by rows and by columns. In your report, connect the hypothesis to the measurements, the correctness check and the limitations of the experiment.",
    "task": "Write the README in English. Include build commands, matrix dimensions, the median of five runs for each version and a check that the checksums match. Write two sentences describing your work for a junior job application.",
    "check": "What information will help a reviewer verify the reported speedup?",
    "answer": "The source code for both versions, input data, environment, build options, measurement procedure and a check that the results agree."
   },
   {
    "title": "Median and spread of runtimes",
    "explanation": "An unusual run can distort the conclusion. Keep the raw measurements and sort a copy. The median describes the center, while the minimum and maximum help reveal instability. Use the same summary rule for both versions.",
    "task": "Include <vector> and <algorithm>. Verify a median of 8.1, a minimum of 7.9 and a maximum of 24.0. Add a sixth measurement of 8.3 and adapt the formula for an even sample size. Handle an empty sample before indexing it.",
    "check": "What is the median after adding 8.3?",
    "answer": "The middle two values are 8.1 and 8.2. Their mean is 8.15."
   },
   {
    "title": "Timing individual stages",
    "explanation": "The total runtime hides how much time each stage takes. Record timestamps around preparation, computation and output. In a sequential program, adjacent intervals with shared endpoints add up to the time between the first and last timestamps.",
    "task": "Include <chrono>, <numeric>, <iostream> and <vector>. After end, print the intervals in milliseconds. Check that the sum is 2000000 and that the intervals add up to end-start within rounding error. Repeat with one tenth as many elements.",
    "check": "Preparation takes 6 ms, the kernel takes 3 ms and output takes 1 ms. How long does the whole program take after a threefold kernel speedup?",
    "answer": "8 ms: 6+1+1. Compared with the original 10 ms, the overall speedup is 1.25."
   },
   {
    "title": "Speedup and efficiency",
    "explanation": "Strong scaling keeps the workload fixed while varying the number of workers. Divide the runtime with one worker by the runtime with P workers to obtain speedup. Divide speedup by P to obtain efficiency. Before comparing times, check that every version computes the same result.",
    "task": "Make a table for 1, 2 and 4 workers with runtimes of 12, 7 and 4 seconds. Calculate speedup and efficiency. Repeat with your OpenMP program using the available thread counts and identical inputs and flags.",
    "check": "What efficiency do four workers achieve in this example?",
    "answer": "The speedup is 3 and the efficiency is 0.75, or 75%. Time individual stages to investigate the loss of efficiency."
   },
   {
    "title": "Timing the slowest rank",
    "explanation": "MPI_Wtime measures local intervals in seconds. A collective phase finishes when its last participant finishes. Measure the phase duration on each rank and reduce the durations to their maximum. Subtracting timestamps taken on different ranks requires synchronized clocks.",
    "task": "Insert the timing code into the MPI_Scatterv example. After recording elapsed, reduce local and verify the total sum. Increase the array size until the interval exceeds the timer resolution. Collect the minimum as well. Compare the minimum and maximum for equal and unequal chunk lengths.",
    "check": "Which duration would you use for the computation phase if the local times are 4, 5 and 8 ms?",
    "answer": "About 8 ms if the ranks start together. The mean of 5.67 ms hides the wait for the slowest rank."
   },
   {
    "title": "Varying one factor at a time",
    "explanation": "State a testable hypothesis before running the program. Fix the input, reference result, build options and thread count. Alternating between A and B reduces the impact of gradual changes in conditions. Use one series to look for an effect and a second to check it.",
    "task": "Use the CSV layout shown. Fill it with your own matrix traversal or transpose timings, varying one parameter. Run two warm-ups and take ten measurements per version, alternating AB and BA order. Report the medians, spread and raw data. For transpose, also check the outputs element by element.",
    "check": "You measured A with one thread and -O0, and B with four threads and -O3. What conclusion can you draw?",
    "answer": "The measurement compares two combinations of settings. To isolate the effect of thread count, repeat with the same compiler flags."
   },
   {
    "title": "Capstone: A distributed dot product",
    "explanation": "Put a sequential reference implementation, data distribution across MPI processes and a parallel local kernel in one repository. You have already built each part separately. Define the range boundaries, test edge cases and explain the measurements in English.",
    "task": "Write the reference implementation first, then distribute the two input arrays with MPI_Scatterv. When combining MPI and OpenMP, call MPI_Init_thread with MPI_THREAD_FUNNELED, check provided >= MPI_THREAD_FUNNELED on each rank before starting threads and call MPI_Abort if support is insufficient. Only the thread that called MPI_Init_thread may call MPI. Build with mpic++ -O3 -fopenmp main.cpp -o dot. Run two ranks with one thread per rank using OMP_NUM_THREADS=1 mpirun -np 2 ./dot. Test empty input, one element, an odd length and P>N. For a=[1,2,3,4,5] and b=[5,4,3,2,1], expect 35. Test 1×1, 1×2 and 2×1 configurations (ranks × threads) within your available core count. In an English README, include commands, correctness tests, communication and computation times, the SIMD report and limitations. As an optional extension, compare distributing the data with generating it locally.",
    "check": "How can you show that a reported speedup did not come from skipping the last element or leaving communication out of the timing?",
    "answer": "Compare each input chunk element by element with the expected range. Check the final result against the reference for odd lengths and P>N. Time computation separately from the full path including communication, and identify the interval used for each speedup in the README."
   }
  ]
 }
];
for(const m of translations){const target=window.course[m.index];target.topicKey=target.name;target.name=m.name;target.skills=m.skills;target.lessons.forEach((l,j)=>Object.assign(l,m.lessons[j]));}
}

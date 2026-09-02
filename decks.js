const BASE_CARDS = [
  { id: "os-1", topic: "os", q: "What are the 4 Coffman conditions for deadlock?", a: "Mutual exclusion, hold and wait, no preemption, and circular wait." },
  { id: "os-2", topic: "os", q: "Difference between process and thread?", a: "Processes have isolated address spaces; threads share memory inside a process with their own stack and registers." },
  { id: "os-3", topic: "os", q: "What is thrashing in virtual memory?", a: "Excessive paging where the OS spends more time swapping pages than executing instructions." },
  { id: "db-1", topic: "dbms", q: "What does 3NF eliminate?", a: "Transitive dependencies of non-prime attributes on candidate keys." },
  { id: "db-2", topic: "dbms", q: "Clustered vs non-clustered index?", a: "Clustered index determines physical row order (one per table); non-clustered stores pointers to rows." },
  { id: "db-3", topic: "dbms", q: "What is a phantom read?", a: "Re-running a range query in the same transaction sees newly inserted or deleted rows from another committed transaction." }
];

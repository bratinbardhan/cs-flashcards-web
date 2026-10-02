const BASE_CARDS = [
  { id: "os-1", topic: "os", q: "What are the 4 Coffman conditions for deadlock?", a: "Mutual exclusion, hold and wait, no preemption, and circular wait." },
  { id: "os-2", topic: "os", q: "Difference between process and thread?", a: "Processes have isolated address spaces; threads share memory inside a process with their own stack and registers." },
  { id: "os-3", topic: "os", q: "What is thrashing in virtual memory?", a: "Excessive paging where the OS spends more time swapping pages than executing instructions." },
  { id: "db-1", topic: "dbms", q: "What does 3NF eliminate?", a: "Transitive dependencies of non-prime attributes on candidate keys." },
  { id: "db-2", topic: "dbms", q: "Clustered vs non-clustered index?", a: "Clustered index determines physical row order (one per table); non-clustered stores pointers to rows." },
  { id: "db-3", topic: "dbms", q: "What is a phantom read?", a: "Re-running a range query in the same transaction sees newly inserted or deleted rows from another committed transaction." }
,
  { id: "cn-1", topic: "cn", q: "Why does TCP use a 3-way handshake?", a: "To synchronize initial sequence numbers and confirm both sides can send and receive." },
  { id: "cn-2", topic: "cn", q: "UDP vs TCP main tradeoff?", a: "UDP is connectionless and lower-latency without delivery guarantees; TCP ensures ordered, reliable delivery." },
  { id: "cn-3", topic: "cn", q: "What does DNS resolve?", a: "Maps human-readable domain names to IP addresses (and related records like MX, CNAME)." }
,
  { id: "ds-1", topic: "dsa", q: "Average vs worst-case lookup in a hash table?", a: "O(1) average with good hashing; O(n) worst case when all keys collide." },
  { id: "ds-2", topic: "dsa", q: "When does Dijkstra fail?", a: "When the graph contains negative edge weights." },
  { id: "ds-3", topic: "dsa", q: "Height of a balanced BST with n nodes?", a: "O(log n), keeping search/insert/delete logarithmic." }
,
  { id: "os-4", topic: "os", q: "What is Belady's anomaly?", a: "Increasing page frames can increase page faults under FIFO page replacement." },
  { id: "os-5", topic: "os", q: "Convoy effect happens in which scheduling algorithm?", a: "FCFS (First-Come, First-Served) when a long CPU-bound process blocks short ones." }
,
  { id: "db-4", topic: "dbms", q: "Why do databases prefer B+ trees over B trees?", a: "All data pointers sit in linked leaf nodes, making range scans sequential and internal nodes higher fan-out." },
  { id: "db-5", topic: "dbms", q: "What is a dirty read?", a: "Reading uncommitted data written by another transaction that may later roll back." }
];

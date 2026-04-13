## Q5 (a) Fix JavaScript — Output Odd Numbers from 0–9 

### Original (buggy) code: 
```js
 count = 2        // ❌ starts at 2 (even)
 count++; }       // ❌ only increments by 1
```

### Fixed code:
```js
 <script type="text/javascript">
  let count = 1;  // ✅ Start at 1 (first odd number)

  document.write("Odd numbers: <br>");

  while (count <= 9) {
    document.write(count + "<br />");
    count += 2;   // ✅ Skip even numbers
  }

  document.write("Loop stopped!");
</script>
```
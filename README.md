# Delivery Fee Calculator

## Program Output

```text
Your delivery fee is 6 GEL.
```

## Test Cases

### 1. Member

- Order total: 30 GEL
- Distance: 5 km
- Is member: true

**Output:**
```text
Your delivery is free!
```

### 2. Large Order

- Order total: 70 GEL
- Distance: 10 km
- Is member: false

**Output:**
```text
Your delivery is free!
```

### 3. Small Order, Long Distance

- Order total: 20 GEL
- Distance: 12 km
- Is member: false

**Output:**
```text
Your delivery fee is 9 GEL.
```

## Error Encountered

**Error:** MODULE_NOT_FOUND

**Cause:** I tried to run the wrong file.

**Solution:** I corrected the file name and ran the correct file using `node delivery.js`.

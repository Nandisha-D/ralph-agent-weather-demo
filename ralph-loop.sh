#!/bin/bash
# Ralph Loop - Autonomous mode (AFK coding)
# Runs until COMPLETE or max iterations reached

MAX_ITERATIONS=${1:-10}  # Default 10 iterations, pass argument to override
ITERATION=0

echo "Starting Ralph Loop with max $MAX_ITERATIONS iterations..."

while [ $ITERATION -lt $MAX_ITERATIONS ]; do
    ITERATION=$((ITERATION + 1))
    echo ""
    echo "=========================================="
    echo "Ralph Iteration $ITERATION of $MAX_ITERATIONS"
    echo "=========================================="
    echo ""
    
    # Run Claude with streaming output and capture for completion check
    OUTPUT=$(claude --print "$(cat prompt.md)" 2>&1 | tee /dev/tty)
    
    # Check for completion signal
    if echo "$OUTPUT" | grep -q "<promise>COMPLETE</promise>"; then
        echo ""
        echo "=========================================="
        echo "Ralph completed all tasks!"
        echo "=========================================="
        exit 0
    fi
    
    # Small delay between iterations
    sleep 2
done

echo ""
echo "=========================================="
echo "Max iterations ($MAX_ITERATIONS) reached"
echo "=========================================="

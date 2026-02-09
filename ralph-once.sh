#!/bin/bash
# Ralph Once - Single iteration (Human-in-the-loop mode)
# Run this, watch what it does, then run it again

echo "🚀 Starting Ralph iteration..."
echo "================================"
echo ""

claude "$(cat prompt.md)"

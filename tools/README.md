# Repository tools

This directory is reserved for small, reviewed development tools that cannot be handled cleanly by npm scripts. No custom tool is needed for the current foundation; process startup uses the cross-platform `concurrently` package.

Future scripts must work on Windows, avoid destructive behavior by default, and document inputs and outputs. Do not place secrets or downloaded project assets here.

# Filtered record listing performance

The record reader computes a checksum after the listing filter matches the record type. Direct reads and included records still provide their checksums. Skipped records still consume the page read budget and undergo the existing confinement, size, shape and identity checks.

On Intel macOS with Kujo 1.5.0, nine alternating runs of a filtered page across thirteen synthetic 930 KB records plus one detail read took a median of 182.17 ms before and 120.77 ms after. The list output and detail digest matched.

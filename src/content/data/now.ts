/**
 * The home page's "now" line. One entry, edited by hand.
 *
 * It restates a next step the author has already published on a project page
 * ("What I'd do next"), so it asserts nothing new about him — but it is the
 * one line on the home page that goes stale, so `updated` is shown beside it
 * and this is the file to change when the real answer changes.
 */
export const now = {
  text: "first GPU run of the CUDA MPPI controller on a Jetson Orin",
  href: "/projects/cuda-mppi-controller",
  updated: "2026-11-03",
} as const;

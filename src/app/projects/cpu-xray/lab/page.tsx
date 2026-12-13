import type { Metadata } from "next";
import Link from "next/link";
import { App as CpuXrayInstrument } from "@/components/cpu-xray/App";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { mutedLink } from "@/components/ui/styles";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "CPU-XRAY — the instrument",
  description:
    "Stall-cycle waterfalls, L1d set/way MESI residency, emitted clang -O2 assembly, and Apple Silicon M2 prediction error across five C kernels.",
  path: "/projects/cpu-xray/lab",
});

/**
 * Full-bleed CPU microarchitecture instrument.
 *
 * Uses `.instrument-scope` for the site's bounded oscilloscope palette
 * exemption and `chrome={false}` so this page owns its `<main>` and `<h1>`.
 */
export default function CpuXrayLabPage() {
  return (
    <>
      <Container>
        <div className="py-10">
          <p className="mb-6 font-mono text-sm">
            <Link href="/projects/cpu-xray" className={mutedLink}>
              ← back to the write-up
            </Link>
          </p>
          <PageHeader
            title="CPU-XRAY"
            lede="Real C11 kernels compiled under clang -O2, replayed through one deterministic microarchitecture engine, and audited against Apple Silicon M2 measurements."
          >
            <p className="mt-4 max-w-2xl font-mono text-sm text-muted">
              Switch between the five benchmark pairs and toggle between{" "}
              <code>m2_approx</code> and <code>x86_server_approx</code> to
              inspect stall breakdowns, L1d set/way MESI lines, emitted ARM64
              assembly, and where fixed-profile predictions agree or diverge
              from silicon.
            </p>
          </PageHeader>
        </div>
      </Container>

      <div className="instrument-scope border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <CpuXrayInstrument chrome={false} />
        </div>
      </div>

      <Container>
        <p className="py-10 font-mono text-sm text-muted">
          The initial calibration bundle, trace frames, and assembly blocks
          render directly in the static HTML. Clicking{" "}
          <strong>Run xray-core (WASM)</strong> or loading an{" "}
          <code>XRAYTR01</code> <code>.bin</code> trace lazy-loads the{" "}
          <code>wasm32-unknown-unknown</code> build of <code>xray-core</code> so
          arbitrary working-set, stride, replacement-policy, prefetcher, and
          trace simulations run client-side with no server.
        </p>
      </Container>
    </>
  );
}

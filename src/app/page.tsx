import { DialogWithFieldsExample } from "@/components/examples/DialogWithFieldsExample"

export default function Home() {
  return (
    <div className="flex flex-1 items-start justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            FormDialog with SelectField &amp; ComboboxField
          </h1>
          <p className="text-sm text-muted-foreground">
            Two examples. The <strong>short dialog</strong> shows the basic
            fixed behaviour. The <strong>tall dialog</strong> is taller than the
            viewport, so its fields area scrolls — open the Country combobox
            mid-scroll to see the popover stay anchored while its own list
            scrolls independently of the dialog body.
          </p>
        </header>

        <section className="rounded-xl border bg-background p-6">
          <DialogWithFieldsExample />
        </section>
      </main>
    </div>
  )
}

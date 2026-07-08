"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/common/forms/CheckboxField"
import { ComboboxField } from "@/components/common/forms/ComboboxField"
import { SelectField } from "@/components/common/forms/SelectField"
import { SwitchField } from "@/components/common/forms/SwitchField"
import { TextField } from "@/components/common/forms/TextField"
import { TextareaField } from "@/components/common/forms/TextareaField"
import { FormDialog } from "@/components/common/overlays/FormDialog"

const ROLE_OPTIONS = [
  { label: "Owner", value: "owner" },
  { label: "Admin", value: "admin" },
  { label: "Member", value: "member" },
  { label: "Viewer", value: "viewer" },
]

// A long list so the Combobox popover scrolls inside the dialog.
const COUNTRY_OPTIONS = [
  "Argentina",
  "Australia",
  "Brazil",
  "Canada",
  "Denmark",
  "Egypt",
  "Finland",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Ireland",
  "Italy",
  "Japan",
  "Kenya",
  "Mexico",
  "Netherlands",
  "New Zealand",
  "Norway",
  "Poland",
  "Portugal",
  "Singapore",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "United Kingdom",
  "United States",
  "Vietnam",
].map((name) => ({ label: name, value: name.toLowerCase().replace(/\s+/g, "-") }))

const TIMEZONE_OPTIONS = [
  "UTC-12:00",
  "UTC-11:00",
  "UTC-10:00",
  "UTC-09:00",
  "UTC-08:00 (Pacific)",
  "UTC-07:00 (Mountain)",
  "UTC-06:00 (Central)",
  "UTC-05:00 (Eastern)",
  "UTC-04:00",
  "UTC-03:00",
  "UTC+00:00 (London)",
  "UTC+01:00 (Berlin)",
  "UTC+02:00",
  "UTC+03:00",
  "UTC+05:30 (India)",
  "UTC+07:00 (Bangkok)",
  "UTC+08:00 (Singapore)",
  "UTC+09:00 (Tokyo)",
  "UTC+10:00 (Sydney)",
  "UTC+12:00 (Auckland)",
].map((label) => ({ label, value: label.split(" ")[0] }))

type MemberForm = {
  name: string
  email: string
  role: string
  country: string
  timezone: string
  bio: string
  notify: boolean
  admin: boolean
}

const EMPTY_FORM: MemberForm = {
  name: "",
  email: "",
  role: "",
  country: "",
  timezone: "",
  bio: "",
  notify: true,
  admin: false,
}

export function DialogWithFieldsExample() {
  const [openShort, setOpenShort] = React.useState(false)
  const [openTall, setOpenTall] = React.useState(false)
  const [form, setForm] = React.useState<MemberForm>(EMPTY_FORM)
  const [saved, setSaved] = React.useState<MemberForm | null>(null)

  function update<K extends keyof MemberForm>(key: K, value: MemberForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function reset() {
    setForm(EMPTY_FORM)
  }

  function handleSubmit(
    close: () => void
  ): (event: React.FormEvent<HTMLFormElement>) => void {
    return (event) => {
      event.preventDefault()
      setSaved(form)
      close()
    }
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          onClick={() => {
            reset()
            setOpenShort(true)
          }}
        >
          Short dialog
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            reset()
            setOpenTall(true)
          }}
        >
          Tall dialog (scrolls)
        </Button>
      </div>

      <p className="max-w-md text-sm text-muted-foreground">
        Open the <strong>tall dialog</strong>, scroll the fields, then open the{" "}
        <strong>Country</strong> combobox partway down — the popover stays
        anchored to its trigger and its own list scrolls independently of the
        dialog body.
      </p>

      {saved ? (
        <pre className="w-full max-w-md overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs">
          {JSON.stringify(saved, null, 2)}
        </pre>
      ) : null}

      {/* Short dialog — no internal scroll. */}
      <FormDialog
        open={openShort}
        onOpenChange={setOpenShort}
        title="Invite member"
        description="A compact form: the dialog is shorter than the viewport."
        onSubmit={handleSubmit(() => setOpenShort(false))}
        submitLabel="Send invite"
      >
        <TextField
          label="Name"
          value={form.name}
          onChange={(v) => update("name", v)}
          placeholder="Ada Lovelace"
        />
        <SelectField
          label="Role"
          value={form.role}
          onChange={(v) => update("role", v)}
          options={ROLE_OPTIONS}
          placeholder="Select a role"
        />
        <ComboboxField
          label="Country"
          value={form.country}
          onChange={(v) => update("country", v)}
          options={COUNTRY_OPTIONS}
          placeholder="Select a country"
          searchPlaceholder="Search countries…"
        />
      </FormDialog>

      {/* Tall dialog — enough fields to force the dialog body to scroll. */}
      <FormDialog
        open={openTall}
        onOpenChange={setOpenTall}
        title="Member profile"
        description="This form is taller than the dialog, so the fields area scrolls while the header and footer stay pinned."
        onSubmit={handleSubmit(() => setOpenTall(false))}
        submitLabel="Save profile"
      >
        <TextField
          label="Full name"
          value={form.name}
          onChange={(v) => update("name", v)}
          placeholder="Ada Lovelace"
        />
        <TextField
          label="Email"
          type="email"
          value={form.email}
          onChange={(v) => update("email", v)}
          placeholder="ada@example.com"
        />
        <SelectField
          label="Role"
          value={form.role}
          onChange={(v) => update("role", v)}
          options={ROLE_OPTIONS}
          placeholder="Select a role"
        />
        {/* The combobox sits mid-form so you can scroll it into view, then open it. */}
        <ComboboxField
          label="Country"
          value={form.country}
          onChange={(v) => update("country", v)}
          options={COUNTRY_OPTIONS}
          placeholder="Select a country"
          searchPlaceholder="Search countries…"
        />
        <ComboboxField
          label="Timezone"
          value={form.timezone}
          onChange={(v) => update("timezone", v)}
          options={TIMEZONE_OPTIONS}
          placeholder="Select a timezone"
          searchPlaceholder="Search timezones…"
        />
        <TextareaField
          label="Bio"
          value={form.bio}
          onChange={(v) => update("bio", v)}
          rows={5}
          placeholder="A short bio…"
        />
        <CheckboxField
          label="Send an email notification"
          checked={form.notify}
          onChange={(v) => update("notify", v)}
          description="The member receives an invite email immediately."
        />
        <SwitchField
          label="Grant admin access"
          checked={form.admin}
          onChange={(v) => update("admin", v)}
          description="Admins can manage members and billing."
        />
      </FormDialog>
    </div>
  )
}

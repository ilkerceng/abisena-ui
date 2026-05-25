const FORM_FIELD_SELECTOR = '[data-form-field]'
const FOCUSABLE_SELECTOR = 'input, button, select, textarea, [role="combobox"]'

export function scrollToFirstFormError(
  container: HTMLElement,
  errors: Partial<Record<string, unknown>>,
) {
  const fields = container.querySelectorAll<HTMLElement>(FORM_FIELD_SELECTOR)

  for (const element of fields) {
    const fieldName = element.dataset.formField
    if (!fieldName || !errors[fieldName]) continue

    element.scrollIntoView({ behavior: 'smooth', block: 'center' })

    const focusable = element.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
    focusable?.focus({ preventScroll: true })
    return
  }
}

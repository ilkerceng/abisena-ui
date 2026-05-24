import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  beforeLoad: () => {
    throw redirect({
      to: '/patients',
      search: { sort: 'appointmentDate_desc' },
    })
  },
})

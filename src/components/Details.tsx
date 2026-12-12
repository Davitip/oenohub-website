import * as Accordion from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

type Item = { title: string; body: ReactNode }

export default function Details({ items, firstOpen = false }: { items: Item[]; firstOpen?: boolean }) {
  return (
    <Accordion.Root className="ink-details" type="single" collapsible defaultValue={firstOpen ? '0' : undefined}>
      {items.map(({ title, body }, i) => (
        <Accordion.Item key={i} className="ink-detail" value={String(i)}>
          <Accordion.Header>
            <Accordion.Trigger>
              {title}<Plus aria-hidden="true" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content forceMount><div>{body}</div></Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

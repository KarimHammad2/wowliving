import { phoneDisplay, phoneHref } from '@/lib/site'

export function PhoneContactTab() {
  return <a href={phoneHref} className="phone-tab">{phoneDisplay}</a>
}

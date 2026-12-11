import { siteInputClass } from '@/components/shared/button-styles'
import { COUNTRY_CODES } from '@/lib/country-codes'
import { cn } from '@/lib/utils'

type PhoneInputGroupProps = {
  id: string
  countryCode: string
  phone: string
  onCountryCodeChange: (code: string) => void
  onPhoneChange: (phone: string) => void
  invalid?: boolean
  describedBy?: string
}

export function PhoneInputGroup({
  id,
  countryCode,
  phone,
  onCountryCodeChange,
  onPhoneChange,
  invalid,
  describedBy,
}: PhoneInputGroupProps) {
  return (
    <div className="flex gap-2">
      <select
        aria-label="Country code"
        name="countryCode"
        autoComplete="tel-country-code"
        value={countryCode}
        onChange={(event) => onCountryCodeChange(event.target.value)}
        className={cn(siteInputClass, 'w-28 shrink-0 px-3')}
      >
        {COUNTRY_CODES.map((country) => (
          <option key={country.code} value={country.code}>
            {country.label}
          </option>
        ))}
      </select>
      <input
        id={id}
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        required
        placeholder="98765 43210"
        value={phone}
        onChange={(event) => onPhoneChange(event.target.value)}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={cn(siteInputClass, 'min-w-0 flex-1')}
      />
    </div>
  )
}

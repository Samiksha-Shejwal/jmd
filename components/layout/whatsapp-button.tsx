import { GENERAL_ENQUIRY_MESSAGE, whatsappUrl } from '@/lib/site'

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl(GENERAL_ENQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Jai Mata Di Real Estate Agency on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-6 sm:bottom-6"
    >
      <img
        src="/images/whatsapp-contact.png"
        alt=""
        aria-hidden="true"
        className="size-14 object-contain drop-shadow-md"
      />
    </a>
  )
}

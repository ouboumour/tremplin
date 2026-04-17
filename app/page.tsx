import ContactForm, { ContactFormValues } from '@/components/ContactForm'
import styles from './page.module.css'

export default function HomePage() {
  async function handleContact(values: ContactFormValues) {
    'use server'
    // Replace with your actual server action / API call
    console.log('Contact form submitted:', values)
  }

  return (
      <>
          <div className={styles.contactWrap}>
            <ContactForm
                backgroundImage="/salon.png"
                onSubmit={handleContact}
            />
          </div>
      </>
  )
}

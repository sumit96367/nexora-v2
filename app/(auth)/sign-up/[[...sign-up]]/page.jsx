import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return (
    <SignUp 
      appearance={{
        variables: {
          colorBackground: '#1A1A26',
          colorText: '#F0EFE9',
          colorPrimary: '#C9A84C',
          colorInputBackground: '#111119',
          colorInputText: '#F0EFE9',
          borderRadius: '0.75rem',
          fontFamily: 'var(--font-body), sans-serif',
        },
        elements: {
          card: 'shadow-none bg-transparent w-full',
          headerTitle: 'font-[var(--font-display)] text-[2.5rem] tracking-tight mb-2',
          headerSubtitle: 'text-[#7A7A8C] text-base mb-6',
          formButtonPrimary: `bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] 
            text-[#09090E] rounded-full font-semibold py-3
            hover:shadow-[0_4px_24px_rgba(201,168,76,0.4)]
            transition-all duration-200 mt-4`,
          formFieldInput: `bg-[#111119] border-[rgba(255,255,255,0.07)] 
            rounded-xl text-[#F0EFE9] h-12
            focus:border-[#C9A84C] focus:ring-[#C9A84C] focus:ring-1`,
          formFieldLabel: 'text-[#C8C7C0] mb-2',
          footerActionLink: 'text-[#C9A84C] hover:text-[#E8C96A]',
          dividerLine: 'bg-[rgba(255,255,255,0.07)]',
          dividerText: 'text-[#7A7A8C]',
          socialButtonsBlockButton: `border border-[rgba(255,255,255,0.07)] 
            bg-[#111119] text-[#F0EFE9] h-12
            hover:border-[rgba(201,168,76,0.25)] hover:bg-[#1A1A26] rounded-xl
            transition-all duration-200`,
          socialButtonsBlockButtonText: 'font-semibold',
          footerActionText: 'text-[#7A7A8C]',
          identityPreviewText: 'text-[#F0EFE9]',
          identityPreviewEditButtonIcon: 'text-[#C9A84C]',
          formFieldAction: 'text-[#C9A84C]',
          formFieldSuccessText: 'text-[#4ADE80]',
        }
      }}
    />
  );
}
import type { Metadata } from 'next'
import {
  LegalLayout,
  KaBlock, EnBlock, LegalDivider,
  KaH2, KaH3, EnH2, EnH3, P, UL, LI,
} from '@/components/layout/LegalLayout'

export const metadata: Metadata = {
  title: 'Privacy Policy — Unimate',
  description: 'Learn how Unimate collects, uses, and protects your personal information.',
}

const TOC = [
  { id: 'p1',  label: '1. Information We Collect' },
  { id: 'p2',  label: '2. How We Use Your Information' },
  { id: 'p3',  label: '3. Legal Basis for Processing' },
  { id: 'p4',  label: '4. Information Sharing' },
  { id: 'p5',  label: '5. Cookies and Tracking' },
  { id: 'p6',  label: '6. Data Security' },
  { id: 'p7',  label: '7. Data Retention' },
  { id: 'p8',  label: '8. Your Rights' },
  { id: 'p9',  label: '9. Children’s Privacy' },
  { id: 'p10', label: '10. International Data Transfers' },
  { id: 'p11', label: '11. Updates to This Policy' },
  { id: 'p12', label: '12. Contact Us' },
]

const EMAIL = <a href="mailto:info@unimate.ge" style={{ color: 'var(--pink)', fontWeight: 600 }}>info@unimate.ge</a>

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="2025" toc={TOC} kaId="ka-privacy" enId="en-privacy">
      <KaBlock id="ka-privacy">
        <KaH2>კონფიდენციალურობის პოლიტიკა</KaH2>
        <P ka>
          Unimate-ში ჩვენ ვიცავთ თქვენს კონფიდენციალურობას. ეს კონფიდენციალურობის პოლიტიკა განმარტავს, როგორ ვაგროვებთ, ვიყენებთ, ვავრცელებთ და ვიცავთ თქვენს ინფორმაციას ჩვენი პლატფორმის გამოყენებისას. გთხოვთ, ყურადღებით გაეცნოთ ამ პოლიტიკას. Unimate-ის გამოყენებით, თქვენ ეთანხმებით აქ აღწერილ პირობებს.
        </P>

        <KaH3>1. ინფორმაცია, რომელსაც ვაგროვებთ</KaH3>
        <P ka>ჩვენ შეგვიძლია შევაგროვოთ შემდეგი ტიპის ინფორმაცია:</P>
        <P ka><strong style={{ color: 'var(--text)' }}>ა. პირადი ინფორმაცია</strong></P>
        <UL ka>
          <LI>სრული სახელი, ასაკი, სქესი</LI>
          <LI>უნივერსიტეტის სახელი, ფაკულტეტი, აკადემიური დონე</LI>
          <LI>საუნივერსიტეტო ელ-ფოსტის მისამართი</LI>
          <LI>პროფილის ფოტო და BIO (თუ მოწოდებულია)</LI>
          <LI>სოციალური მედიის ბმულები (მაგ., LinkedIn)</LI>
        </UL>
        <P ka><strong style={{ color: 'var(--text)' }}>ბ. გამოყენების ინფორმაცია</strong></P>
        <UL ka>
          <LI>IP მისამართი და მოწყობილობის ინფორმაცია</LI>
          <LI>შესვლის დრო და აქტივობის ჟურნალები</LI>
          <LI>ურთიერთქმედება სხვა მომხმარებლებთან (პოსტები, კომენტარები, ჩეთები)</LI>
          <LI>კლუბებისა და ჯგუფების მონაწილეობის მონაცემები</LI>
        </UL>
        <P ka><strong style={{ color: 'var(--text)' }}>გ. დამატებითი ინფორმაცია</strong></P>
        <UL ka>
          <LI>ინტერესები, ჰობი, ენები</LI>
          <LI>სამუშაო და აკადემიური ისტორია</LI>
          <LI>კონტენტისა და კომუნიკაციის პრეფერენციები</LI>
        </UL>

        <KaH3>2. როგორ ვიყენებთ თქვენს ინფორმაციას</KaH3>
        <P ka>ჩვენ ვიყენებთ თქვენს ინფორმაციას:</P>
        <UL ka>
          <LI>Unimate პლატფორმის უზრუნველსაყოფად, ოპერირებისა და შენარჩუნებისთვის</LI>
          <LI>მომხმარებლის გამოცდილების პერსონალიზაციისა და შესაბამისი ჯგუფების შეთავაზებისთვის</LI>
          <LI>პლატფორმის დიზაინისა და ფუნქციონალების გაუმჯობესებისთვის</LI>
          <LI>მომხმარებლებს შორის კომუნიკაციისთვის</LI>
          <LI>პლატფორმის უსაფრთხოების მონიტორინგისა და წესების აღსრულებისთვის</LI>
          <LI>მომხმარებლის მოთხოვნებზე პასუხისთვის</LI>
          <LI>განახლებებისა და სიახლეების მიწოდებისთვის ელ-ფოსტით და აპლიკაციაში შეტყობინებებით</LI>
        </UL>

        <KaH3>3. დამუშავების იურიდიული საფუძველი</KaH3>
        <P ka>ჩვენ ვაგროვებთ და ვამუშავებთ პირად მონაცემებს შემდეგ იურიდიულ საფუძვლებზე დაყრდნობით:</P>
        <UL ka>
          <LI>თქვენი თანხმობა რეგისტრაციისას ან ნებაყოფლობით ინფორმაციის მიწოდებისას</LI>
          <LI>ხელშეკრულების განხორციელება (გამოყენების პირობები)</LI>
          <LI>ლეგიტიმური ინტერესი (მაგ., პლატფორმის გაუმჯობესება, თაღლითობის აღმოჩენა)</LI>
          <LI>იურიდიული ვალდებულებები საქართველოს კანონმდებლობის შესაბამისად</LI>
        </UL>

        <KaH3>4. ინფორმაციის გაზიარება და გამჟღავნება</KaH3>
        <P ka>ჩვენ არ ვყიდით თქვენს მონაცემებს. ჩვენ შეიძლება გავაზიაროთ ინფორმაცია:</P>
        <UL ka>
          <LI>შიდა გუნდის წევრებთან პლატფორმის მოვლისა და მოდერაციისთვის</LI>
          <LI>უნივერსიტეტის ადმინისტრაციასთან, თუ ეს თქვენ მიერ არის მკაფიოდ ნებადართული</LI>
          <LI>მესამე მხარის სერვისის პროვაიდერებთან (მაგ., ღრუბლოვანი ჰოსტინგი, ანალიტიკა) მკაცრი კონფიდენციალურობის ხელშეკრულებების ქვეშ</LI>
          <LI>მთავრობასთან ან იურიდიულ ორგანოებთან, თუ ეს კანონით არის მოთხოვნილი</LI>
        </UL>

        <KaH3>5. ქუქისები და თვალყურის დევნება</KaH3>
        <P ka>ჩვენ შეიძლება გამოვიყენოთ ქუქისები და მსგავსი ტექნოლოგიები:</P>
        <UL ka>
          <LI>თქვენი ამოცნობისთვის, შესვლისას</LI>
          <LI>მოხმარების პროცესის თვალყურის დევნისთვის</LI>
          <LI>პრეფერენციების შენახვისთვის, გაუმჯობესებული ფუნქციონალისთვის</LI>
        </UL>
        <P ka>თქვენ შეგიძლიათ აკონტროლოთ ქუქისების პარამეტრები თქვენი ბრაუზერის საშუალებით.</P>

        <KaH3>6. მონაცემთა უსაფრთხოება</KaH3>
        <P ka>ჩვენ ვიყენებთ:</P>
        <UL ka>
          <LI>End-to-end დაშიფვრას მგრძნობიარე მონაცემებისთვის</LI>
          <LI>უსაფრთხო ღრუბლოვან ინფრასტრუქტურას</LI>
          <LI>რეგულარულ დაცულობის შეფასებებს</LI>
          <LI>წვდომის კონტროლისა და მონაცემების მინიმიზაციის პრინციპებს</LI>
        </UL>
        <P ka>თუმცა, არცერთი სისტემა არ არის 100% უსაფრთხო. ჩვენ გირჩევთ გამოიყენოთ ძლიერი პაროლები და არ გააზიაროთ მგრძნობიარე მონაცემები საზოგადო პოსტებში.</P>

        <KaH3>7. მონაცემების შენახვა</KaH3>
        <P ka>ჩვენ ვინახავთ პირად მონაცემებს მხოლოდ იმ ხანგრძლივობით, რაც საჭიროა ზემოთ აღწერილი მიზნების შესასრულებლად ან კანონით მოთხოვნილი ხანგრძლივობით. თქვენ შეგიძლიათ ნებისმიერ დროს მოითხოვოთ ანგარიშის გაუქმება.</P>

        <KaH3>8. თქვენი უფლებები</KaH3>
        <P ka>საქართველოს მონაცემთა დაცვის კანონების თანახმად, თქვენ შეგიძლიათ:</P>
        <UL ka>
          <LI>წვდომა გქონდეთ მონაცემებზე, რომლებსაც ჩვენ ვინახავთ თქვენ შესახებ</LI>
          <LI>მოითხოვოთ არაზუსტი ინფორმაციის გასწორება</LI>
          <LI>მოითხოვოთ თქვენი ანგარიშის წაშლა</LI>
          <LI>ნებისმიერ დროს გაუქმოთ თქვენი თანხმობა</LI>
        </UL>
        <P ka>ამ უფლებების განსახორციელებლად დაგვიკავშირდით: {EMAIL}</P>

        <KaH3>9. ბავშვთა კონფიდენციალურობა</KaH3>
        <P ka>Unimate განკუთვნილია 17 წლისა და ზემოთ ასაკის პირებისთვის. ჩვენ ცნობიერად არ ვაგროვებთ მონაცემებს 17 წლამდე ასაკის პირებისგან. თუ ასეთი მონაცემები აღმოჩნდება, ისინი დაუყოვნებლივ წაიშლება.</P>

        <KaH3>10. საერთაშორისო მონაცემთა ტრანსფერები</KaH3>
        <P ka>Unimate ძირითადად მოქმედებს საქართველოში. თუ თქვენი მონაცემები საზღვარგარეთ გადაიცემა (მაგ., ღრუბლოვანი სერვისების საშუალებით), ჩვენ უზრუნველვყოფთ მათ დაცვას ექვივალენტური გარანტიებით.</P>

        <KaH3>11. პოლიტიკის განახლება</KaH3>
        <P ka>ჩვენ შეიძლება პერიოდულად განვაახლოთ კონფიდენციალურობის პოლიტიკა. ცვლილებები გამოქვეყნდება ამ გვერდზე განახლების ძალაში შესვლის თარიღით.</P>

        <KaH3>12. დაგვიკავშირდით</KaH3>
        <P ka>კონფიდენციალურობის პოლიტიკასთან დაკავშირებული ნებისმიერი კითხვის შემთხვევაში მოგვწერეთ: {EMAIL}</P>
      </KaBlock>

      <LegalDivider />

      <EnBlock id="en-privacy">
        <EnH2>Privacy Policy</EnH2>
        <P>
          At Unimate, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform. Please read this policy carefully. By using Unimate, you consent to the practices described herein.
        </P>

        <EnH3 id="p1">1. Information We Collect</EnH3>
        <P>We may collect the following types of information:</P>
        <P><strong style={{ color: 'var(--text)' }}>a. Personal Information</strong></P>
        <UL>
          <LI>Full name, age, gender</LI>
          <LI>University name, faculty, academic level</LI>
          <LI>Institutional email address</LI>
          <LI>Profile photo and bio (if provided)</LI>
          <LI>Social links (e.g., LinkedIn – optional)</LI>
        </UL>
        <P><strong style={{ color: 'var(--text)' }}>b. Usage Information</strong></P>
        <UL>
          <LI>IP address and device information</LI>
          <LI>Login timestamps and activity logs</LI>
          <LI>Interactions with other users (posts, comments, chats)</LI>
          <LI>Club and community participation data</LI>
        </UL>
        <P><strong style={{ color: 'var(--text)' }}>c. Optional Information</strong></P>
        <UL>
          <LI>Interests, hobbies, languages</LI>
          <LI>Employment and academic history</LI>
          <LI>Preferences for content and communication</LI>
        </UL>

        <EnH3 id="p2">2. How We Use Your Information</EnH3>
        <P>We use your information to:</P>
        <UL>
          <LI>Provide, operate, and maintain the Unimate platform</LI>
          <LI>Personalize user experience and suggest relevant communities</LI>
          <LI>Improve the platform&rsquo;s design and functionality</LI>
          <LI>Enable communication between users</LI>
          <LI>Monitor platform safety and enforce community rules</LI>
          <LI>Respond to user support requests</LI>
          <LI>Deliver updates and announcements via email and in-app notifications</LI>
        </UL>

        <EnH3 id="p3">3. Legal Basis for Processing</EnH3>
        <P>We collect and process personal data based on the following legal grounds:</P>
        <UL>
          <LI>Your consent when you register or voluntarily provide information</LI>
          <LI>Performance of a contract (Terms of Use)</LI>
          <LI>Legitimate interest (e.g., platform improvement, fraud detection)</LI>
          <LI>Legal obligations under Georgian law</LI>
        </UL>

        <EnH3 id="p4">4. Information Sharing and Disclosure</EnH3>
        <P>We do not sell your data. We may share information with:</P>
        <UL>
          <LI>Internal team members for platform maintenance and moderation</LI>
          <LI>University administration if explicitly permitted by you</LI>
          <LI>Third-party service providers (e.g., cloud hosting, analytics) under strict confidentiality agreements</LI>
          <LI>Government or legal authorities if required by law</LI>
        </UL>

        <EnH3 id="p5">5. Cookies and Tracking</EnH3>
        <P>We may use cookies and similar technologies to:</P>
        <UL>
          <LI>Recognize you when you log in</LI>
          <LI>Track usage patterns</LI>
          <LI>Store preferences for improved functionality</LI>
        </UL>
        <P>You can control cookie settings through your browser.</P>

        <EnH3 id="p6">6. Data Security</EnH3>
        <P>We employ:</P>
        <UL>
          <LI>End-to-end encryption for sensitive data</LI>
          <LI>Secure cloud infrastructure</LI>
          <LI>Regular vulnerability assessments</LI>
          <LI>Access controls and data minimization principles</LI>
        </UL>
        <P>However, no system is 100% secure. We encourage you to use strong passwords and avoid sharing sensitive data in public posts.</P>

        <EnH3 id="p7">7. Data Retention</EnH3>
        <P>We retain personal data only as long as necessary to fulfill the purposes described above or as required by law. You may request account deletion at any time.</P>

        <EnH3 id="p8">8. Your Rights</EnH3>
        <P>Under Georgian data protection laws, you may:</P>
        <UL>
          <LI>Access the data we hold about you</LI>
          <LI>Request correction of inaccurate information</LI>
          <LI>Request deletion of your account</LI>
          <LI>Withdraw your consent at any time</LI>
        </UL>
        <P>To exercise these rights, contact us at {EMAIL}</P>

        <EnH3 id="p9">9. Children&rsquo;s Privacy</EnH3>
        <P>Unimate is intended for individuals aged 17 and above. We do not knowingly collect data from anyone under 17. If such data is discovered, it will be promptly deleted.</P>

        <EnH3 id="p10">10. International Data Transfers</EnH3>
        <P>Unimate primarily operates in Georgia. If your data is transferred internationally (e.g., through cloud services), we ensure it is protected by equivalent safeguards.</P>

        <EnH3 id="p11">11. Updates to This Policy</EnH3>
        <P>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.</P>

        <EnH3 id="p12">12. Contact Us</EnH3>
        <P>For any questions regarding this Privacy Policy, reach us at: {EMAIL}</P>
      </EnBlock>
    </LegalLayout>
  )
}

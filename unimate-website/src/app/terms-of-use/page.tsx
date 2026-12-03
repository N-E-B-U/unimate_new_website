import type { Metadata } from 'next'
import {
  LegalLayout,
  KaBlock, EnBlock, LegalDivider,
  KaH2, KaH3, EnH2, EnH3, P, UL, LI,
} from '@/components/layout/LegalLayout'

export const metadata: Metadata = {
  title: 'Terms of Use — Unimate',
  description: 'Terms and conditions for using the Unimate platform.',
}

const TOC = [
  { id: 't1',  label: '1. Acceptance of Terms' },
  { id: 't2',  label: '2. Eligibility' },
  { id: 't3',  label: '3. Account Registration' },
  { id: 't4',  label: '4. User Responsibilities' },
  { id: 't5',  label: '5. Platform Features' },
  { id: 't6',  label: '6. Content Ownership & Usage' },
  { id: 't7',  label: '7. Privacy' },
  { id: 't8',  label: '8. Code of Conduct' },
  { id: 't9',  label: '9. Paid Services' },
  { id: 't10', label: '10. Termination' },
  { id: 't11', label: '11. Liability & Disclaimer' },
  { id: 't12', label: '12. Changes to Terms' },
  { id: 't13', label: '13. Governing Law' },
  { id: 't14', label: '14. Contact' },
]

export default function TermsOfUsePage() {
  return (
    <LegalLayout title="Terms of Use" lastUpdated="2025" toc={TOC} kaId="ka-terms" enId="en-terms">
      <KaBlock id="ka-terms">
        <KaH2>გამოყენების პირობები</KaH2>
        <P ka>
          კეთილი იყოს თქვენი მობრძანება Unimate-ზე – სტუდენტურ სოციალურ პლატფორმაზე, რომელიც შექმნილია სტუდენტების დასაკავშირებლად ერთმანეთთან საერთო ინტერესების მეშვეობით. გამოყენების პირობები არეგულირებს თქვენს წვდომასა და გამოყენებას პლატფორმის, მათ შორის ყველა ჩვენთან ასოცირებული აპლიკაციისა და სერვისის.
        </P>

        <KaH3>1. პირობების მიღება</KaH3>
        <P ka>პლატფორმაზე რეგისტრაციით ან გამოყენებით, თქვენ თანხმდებით შეასრულოთ და დაემორჩილოთ ამ წესებს. თუ არ ეთანხმებით, გთხოვთ, ნუ გამოიყენებთ სერვისს.</P>

        <KaH3>2. უფლებამოსილება</KaH3>
        <P ka>თქვენ უნდა იყოთ:</P>
        <UL ka>
          <LI>სტუდენტი, კურსდამთავრებული ან თანამშრომელი მოქმედი საუნივერსიტეტო ელფოსტით</LI>
          <LI>მინიმუმ 17 წლის. Unimate იტოვებს უფლებას გადაამოწმოს თქვენი უფლებამოსილება.</LI>
        </UL>

        <KaH3>3. ანგარიშის რეგისტრაცია</KaH3>
        <UL ka>
          <LI>რეგისტრაციისთვის საჭიროა ზუსტი პირადი და აკადემიური მონაცემები.</LI>
          <LI>თქვენ პასუხისმგებელი ხართ თქვენი ანგარიშის მონაცემების კონფიდენციალურობის შენარჩუნებაზე.</LI>
          <LI>არასწორი ინფორმაციის მოწოდებამ შეიძლება გამოიწვიოს დროებითი შეჩერება ან გაუქმება ანგარიშის.</LI>
        </UL>

        <KaH3>4. მომხმარებლის ვალდებულებები</KaH3>
        <P ka>თქვენ ეთანხმებით:</P>
        <UL ka>
          <LI>გამოიყენოთ პლატფორმა კანონიერი, საგანმანათლებლო და ქომუნითების შემქმნელი მიზნებისთვის</LI>
          <LI>თავი შეიკავოთ სხვების შევიწროვებისგან, შეურაცხყოფისგან ან სხვის სახელით საუბრისგან.</LI>
          <LI>არ ატვირთოთ მავნე ან შეურაცხმყოფელი კონტენტი</LI>
          <LI>პატივი სცეთ სხვების ინტელექტუალური საკუთრების უფლებებს</LI>
        </UL>

        <KaH3>5. პლატფორმის ფუნქციები</KaH3>
        <P ka>Unimate საშუალებას გაძლევთ:</P>
        <UL ka>
          <LI>შეუერთდეთ/შექმნათ სტუდენტური კლუბები და ჯგუფები</LI>
          <LI>მონაწილეობა მიიღოთ ღონისძიებებსა და აქტივობებში</LI>
          <LI>ისაუბროთ ჩატისა და ფორუმების მეშვეობით</LI>
          <LI>წვდომა გქონდეთ უნივერსიტეტის სპეციფიკურ რესურსებსა და განცხადებებზე</LI>
        </UL>
        <P ka>გარკვეული პრემიუმ ფუნქციები შეიძლება მოითხოვდეს გამოწერას (იხ. 9-ე განყოფილება).</P>

        <KaH3>6. კონტენტის საკუთრება და გამოყენება</KaH3>
        <UL ka>
          <LI>მომხმარებლები ინარჩუნებენ თავიანთი ორიგინალური კონტენტის საკუთრებას</LI>
          <LI>კონტენტის გამოქვეყნებით, თქვენ გადაცემთ Unimate-ს არაექსკლუზიურ, უფლებას მისი გამოყენების, ჩვენების და გაზიარების მიზნით პლატფორმის ფარგლებში</LI>
          <LI>ჩვენ ვიტოვებთ უფლებას მოვახდინოთ მოდერაცია ან წავშალოთ კონტენტი, რომელიც არღვევს ამ პირობებს</LI>
        </UL>

        <KaH3>7. კონფიდენციალურობა</KaH3>
        <UL ka>
          <LI>თქვენი მონაცემები მართულია ჩვენი კონფიდენციალურობის პოლიტიკის შესაბამისად</LI>
          <LI>ჩვენ ვიყენებთ საუნივერსიტეტო ელფოსტის მისამართებს მომხმარებლების გადასამოწმებლად და დახურული ქსელის გარემოს შესანარჩუნებლად</LI>
          <LI>მგრძნობიარე მონაცემები არასდროს იქნება გაზიარებული მესამე მხარეებთან თქვენი თანხმობის გარეშე</LI>
        </UL>

        <KaH3>8. ქცევის კოდექსი</KaH3>
        <UL ka>
          <LI>დაიცავით წესები, მათ შორის პატივისცემა და აკადემიური კეთილსინდისიერება.</LI>
          <LI>თავი შეიკავეთ უნივერსიტეტის კონფიდენციალური მასალის გამოქვეყნებისგან ან დისკრიმინაციაში ჩართვისგან</LI>
          <LI>შეურაცხყოფა, ტროლინგი და სპამი გამოიწვევს დროებით შეჩერებას ან მუდმივ გაუქმებას წვდომის.</LI>
        </UL>

        <KaH3>9. ფასიანი სერვისები</KaH3>
        <UL ka>
          <LI>Unimate შეიძლება შესთავაზოს პრემიუმ წევრობა მომხმარებლებს</LI>
          <LI>გადახდის პირობები და დაბრუნების პოლიტიკა იქნება ნაჩვენები შესყიდვისას</LI>
          <LI>სერვისების არაავტორიზებული გადაყიდვა ან გაზიარება აკრძალულია</LI>
        </UL>

        <KaH3>10. შეწყვეტა</KaH3>
        <P ka>Unimate-მა შეიძლება შეაჩეროს ან გააუქმოს თქვენი ანგარიში, თუ:</P>
        <UL ka>
          <LI>დაარღვევთ ამ წესებს ან თემის რეგულაციებს;</LI>
          <LI>მონაწილეობთ ისეთ ქმედებაში, რომელიც აზიანებს სხვა მომხმარებლებს ან პლატფორმას.</LI>
        </UL>
        <P ka>თქვენ შეგიძლიათ ნებისმიერ დროს მოითხოვოთ თქვენი ანგარიშის წაშლა.</P>

        <KaH3>11. პასუხისმგებლობა და უარყოფა</KaH3>
        <UL ka>
          <LI>Unimate მოწოდებულია &ldquo;როგორც არის&rdquo; გარანტიების გარეშე.</LI>
          <LI>არ ვიღებთ პასუხისმგებლობას მომხმარებლის მიერ შექმნილ შინაარსზე ან მესამე მხარის ბმულებზე.</LI>
          <LI>არ ვიძლევით გარანტიას უწყვეტი წვდომის ან მონაცემთა დაკარგვის თავიდან აცილების შესახებ.</LI>
        </UL>

        <KaH3>12. წესების ცვლილება</KaH3>
        <P ka>შესაძლოა შევცვალოთ წესები. არსებითი ცვლილებები გამოცხადდება პლატფორმაზე ან ელფოსტით. ცვლილებების შემდეგ პლატფორმის გაგრძელებული გამოყენება ნიშნავს თქვენს თანხმობას.</P>

        <KaH3>13. მმართველი კანონი</KaH3>
        <P ka>ეს წესები რეგულირდება და ინტერპრეტირდება საქართველოს კანონმდებლობის მიხედვით. ყველა დავა გადაწყდება საქართველოს სასამართლოებში.</P>

        <KaH3>14. კონტაქტი</KaH3>
        <P ka>
          თუ გაქვთ შეკითხვები ამ წესებთან დაკავშირებით, დაგვიკავშირდით:{' '}
          <a href="mailto:info@unimate.ge" style={{ color: 'var(--pink)', fontWeight: 600 }}>info@unimate.ge</a>
        </P>
      </KaBlock>

      <LegalDivider />

      <EnBlock id="en-terms">
        <EnH2>Terms of Use</EnH2>
        <P>
          Welcome to Unimate – a university-based social platform designed to connect students through communities and shared interests. These Terms of Use govern your access to and use of our platform, including all associated applications and services.
        </P>

        <EnH3 id="t1">1. Acceptance of Terms</EnH3>
        <P>By registering or using the platform, you agree to comply with and be bound by these Terms. If you do not agree, please do not use the service.</P>

        <EnH3 id="t2">2. Eligibility</EnH3>
        <P>You must be:</P>
        <UL>
          <LI>A university student, alumni, or staff with a valid institutional email.</LI>
          <LI>At least 17 years old. Unimate reserves the right to verify your eligibility.</LI>
        </UL>

        <EnH3 id="t3">3. Account Registration</EnH3>
        <UL>
          <LI>Registration requires accurate personal and academic data.</LI>
          <LI>You are responsible for maintaining the confidentiality of your account credentials.</LI>
          <LI>Misrepresentation may lead to suspension or termination.</LI>
        </UL>

        <EnH3 id="t4">4. User Responsibilities</EnH3>
        <P>You agree to:</P>
        <UL>
          <LI>Use the platform for lawful, educational, and community-building purposes.</LI>
          <LI>Avoid harassing, abusing, or impersonating others.</LI>
          <LI>Not upload harmful or offensive content.</LI>
          <LI>Respect the intellectual property rights of others.</LI>
        </UL>

        <EnH3 id="t5">5. Platform Features</EnH3>
        <P>Unimate allows you to:</P>
        <UL>
          <LI>Join/create student clubs and communities.</LI>
          <LI>Participate in events and discussions.</LI>
          <LI>Communicate via chat and forums.</LI>
          <LI>Access university-specific resources and announcements.</LI>
        </UL>
        <P>Certain premium features may require a subscription (see Section 9).</P>

        <EnH3 id="t6">6. Content Ownership &amp; Usage</EnH3>
        <UL>
          <LI>Users retain ownership of their original content.</LI>
          <LI>By posting content, you grant Unimate a non-exclusive, royalty-free license to use, display, and share it within the platform.</LI>
          <LI>We reserve the right to moderate or remove content that violates these Terms.</LI>
        </UL>

        <EnH3 id="t7">7. Privacy</EnH3>
        <UL>
          <LI>Your data is handled in accordance with our Privacy Policy.</LI>
          <LI>We use institutional email addresses to verify users and maintain a closed network environment.</LI>
          <LI>Sensitive data will never be shared with third parties without your consent.</LI>
        </UL>

        <EnH3 id="t8">8. Code of Conduct</EnH3>
        <UL>
          <LI>Follow community guidelines, including respectful communication and academic integrity.</LI>
          <LI>Refrain from posting confidential university material or engaging in discrimination.</LI>
          <LI>Abuse, trolling, and spam will result in suspension or a permanent ban.</LI>
        </UL>

        <EnH3 id="t9">9. Paid Services</EnH3>
        <UL>
          <LI>Unimate may offer premium memberships for clubs or organizations.</LI>
          <LI>Fees, payment terms, and refund policies will be displayed at checkout.</LI>
          <LI>Unauthorized resale or sharing of services is prohibited.</LI>
        </UL>

        <EnH3 id="t10">10. Termination</EnH3>
        <P>Unimate may suspend or terminate your account if:</P>
        <UL>
          <LI>You violate these Terms or community rules.</LI>
          <LI>You engage in conduct harmful to other users or the platform.</LI>
        </UL>
        <P>You may request deletion of your account at any time.</P>

        <EnH3 id="t11">11. Liability &amp; Disclaimer</EnH3>
        <UL>
          <LI>Unimate is provided &ldquo;as-is&rdquo; with no warranties.</LI>
          <LI>We are not liable for user-generated content or third-party links.</LI>
          <LI>We do not guarantee uninterrupted access or data loss prevention.</LI>
        </UL>

        <EnH3 id="t12">12. Changes to Terms</EnH3>
        <P>We may update these Terms. Material changes will be announced via the platform and/or email. Continued use after changes implies acceptance.</P>

        <EnH3 id="t13">13. Governing Law</EnH3>
        <P>These Terms are governed by and shall be interpreted under the laws of Georgia. Any disputes shall be resolved through the courts of Georgia.</P>

        <EnH3 id="t14">14. Contact</EnH3>
        <P>
          If you have questions about these Terms, contact us at:{' '}
          <a href="mailto:info@unimate.ge" style={{ color: 'var(--pink)', fontWeight: 600 }}>info@unimate.ge</a>
        </P>
      </EnBlock>
    </LegalLayout>
  )
}

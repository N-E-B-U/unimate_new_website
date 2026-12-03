import type { Metadata } from 'next'
import {
  LegalLayout,
  KaBlock, EnBlock, LegalDivider,
  KaH2, KaH3, EnH2, EnH3, P,
} from '@/components/layout/LegalLayout'

export const metadata: Metadata = {
  title: 'Child Safety Standards — Unimate',
  description:
    "Unimate's child safety standards and commitments to protecting minors on our platform.",
}

const TOC = [
  { id: 'c1', label: '1. Commitment & Zero-Tolerance' },
  { id: 'c2', label: '2. Platform Access & Eligibility' },
  { id: 'c3', label: '3. Content & Behavior Moderation' },
  { id: 'c4', label: '4. Legal Compliance & CSAM Reporting' },
  { id: 'c5', label: '5. Child Safety Point of Contact' },
  { id: 'c6', label: '6. Policy Update Notice' },
]

const EMAIL = <a href="mailto:info@unimate.ge" style={{ color: 'var(--pink)', fontWeight: 600 }}>info@unimate.ge</a>

export default function ChildSafetyStandardsPage() {
  return (
    <LegalLayout
      title="Child Safety Standards"
      lastUpdated="2025"
      toc={TOC}
      kaId="ka-child"
      enId="en-child"
      titleSize="clamp(34px,5.5vw,64px)"
    >
      <KaBlock id="ka-child">
        <KaH2>ბავშვთა უსაფრთხოების სტანდარტები</KaH2>

        <KaH3>1. ვალდებულება და ნულოვანი ტოლერანტობის პოლიტიკა</KaH3>
        <P ka>
          Unimate-ს აქვს ნულოვანი ტოლერანტობა ბავშვთა სექსუალური ძალადობისა და ექსპლუატაციის მიმართ (CSAE) და პლატფორმაზე მკაცრად კრძალავს ბავშვთა სექსუალურ ძალადობასა და ექსპლუატაციასთან დაკავშირებულ ნებისმიერ კონტენტსა და ქცევას.
        </P>
        <P ka>
          Unimate ვალდებულია უზრუნველყოს პლატფორმის ისეთი გარემო, სადაც ბავშვთა სექსუალური ძალადობა და ექსპლუატაცია აკრძალულია და სადაც მომხმარებლებს შეუძლიათ შეატყობინონ პლატფორმას იმ კონტენტის ან ქცევის შესახებ, რომელიც შესაძლოა ამ სტანდარტებს არღვევდეს. ბავშვთა სექსუალური ძალადობის ამსახველი მასალის (CSAM) გამოვლენის შემთხვევაში, ასეთი მასალა ექვემდებარება წაშლას ამ პოლიტიკისა და მოქმედი კანონმდებლობის შესაბამისად.
        </P>

        <KaH3>2. პლატფორმაზე წვდომა და გამოყენების უფლება</KaH3>
        <P ka>
          Unimate არის სოციალური პლატფორმა, რომელიც განკუთვნილია სტუდენტებისთვის. ანგარიშის შექმნისთვის აუცილებელია მოქმედი უნივერსიტეტის ელფოსტის მისამართის დადასტურება.
        </P>
        <P ka>
          უნივერსიტეტის ელფოსტაზე დაფუძნებული წვდომის კონტროლი მიზნად ისახავს პლატფორმაზე წვდომის შეზღუდვას უნივერსიტეტის სტუდენტური საზოგადოებით. Unimate არ აძლევს უფლებას პლატფორმის გამოყენებას ბავშვთა სექსუალური ძალადობისა და ექსპლუატაციის მიზნით და კრძალავს CSAM-ის ან ბავშვთა სექსუალურ ექსპლუატაციასთან დაკავშირებული სხვა აკრძალული კონტენტის გაზიარებას, გავრცელებას, მოთხოვნას ან მასთან დაკავშირებულ სხვა ქმედებას.
        </P>

        <KaH3>3. კონტენტისა და ქცევის მოდერაცია</KaH3>
        <P ka>
          Unimate იყენებს პლატფორმაზე არსებულ კონტენტის მოდერაციის მექანიზმებს კონტენტისა და მომხმარებელთა აქტივობის შესაფასებლად და პლატფორმის სტანდარტების დარღვევების გამოსავლენად.
        </P>
        <P ka>
          მომხმარებლებს აქვთ აპლიკაციაში ინტეგრირებული შეტყობინებისა და დაბლოკვის ფუნქცია, რომლის საშუალებითაც შეუძლიათ შეატყობინონ Unimate-ს იმ კონტენტის ან ქცევის შესახებ, რომელიც, მათი მოსაზრებით, არღვევს პლატფორმის სტანდარტებს, მათ შორის შესაძლო CSAE-სთან დაკავშირებული კონტენტისა ან ქცევის შესახებ. შეტყობინებებს განიხილავს Unimate-ის მოდერაციის გუნდი და შესაბამისი რეაგირება ხორციელდება მოქმედი პლატფორმის სტანდარტების შესაბამისად.
        </P>
        <P ka>
          Unimate ვალდებულია წაშალოს CSAM იმ შემთხვევაში, როდესაც მის არსებობას პლატფორმაზე შეიტყობს. ბავშვთა უსაფრთხოების სტანდარტების დამრღვევი კონტენტი ან ქცევა ასევე შეიძლება დაექვემდებაროს მოდერაციულ ზომებს, მათ შორის წაშლას ან წვდომის შეზღუდვას.
        </P>

        <KaH3>4. კანონმდებლობასთან შესაბამისობა და CSAM-ის შესახებ შეტყობინების ვალდებულება</KaH3>
        <P ka>
          Unimate ვალდებულია დაიცვას ბავშვთა უსაფრთხოებისა და ბავშვთა დაცვის სფეროში მოქმედი შესაბამისი კანონები და რეგულაციები.
        </P>
        <P ka>
          როდესაც Unimate მიიღებს ინფორმაციას დადასტურებული CSAM-ის არსებობის შესახებ, იგი ვალდებულებას იღებს, მიიღოს შესაბამისი ზომები მასალის წასაშლელად და, მოქმედი კანონმდებლობით გათვალისწინებულ შემთხვევებში, დადასტურებული CSAM-ის შესახებ შეატყობინოს National Center for Missing &amp; Exploited Children-ს (NCMEC) ან შესაბამის რეგიონულ, მათ შორის საქართველოს კომპეტენტურ, ორგანოს მოქმედი სამართლებრივი მოთხოვნების შესაბამისად.
        </P>
        <P ka>
          Unimate ასევე ვალდებულია, მოქმედი კანონმდებლობით გათვალისწინებულ შემთხვევებში, ითანამშრომლოს შესაბამის სამართალდამცავ ორგანოებთან ან სხვა კომპეტენტურ უწყებებთან დადასტურებულ CSAM-სა და ბავშვთა უსაფრთხოებასთან დაკავშირებულ სხვა საკითხებზე.
        </P>

        <KaH3>5. ბავშვთა უსაფრთხოების საკონტაქტო პირი</KaH3>
        <P ka>
          Unimate-ს განსაზღვრული აქვს ბავშვთა უსაფრთხოების საკონტაქტო პირი CSAE-სა და CSAM-თან დაკავშირებული შეტყობინებებისა და კომუნიკაციისთვის, ასევე ამ სტანდარტების აღსრულებისა და შესაბამისი განხილვის პროცედურებთან დაკავშირებული საკითხებისთვის.
        </P>
        <P ka>ბავშვთა უსაფრთხოების საკონტაქტო მისამართი: {EMAIL}</P>
        <P ka>
          აღნიშნული საკონტაქტო მისამართის გამოყენება შეუძლიათ შესაბამის სახელმწიფო ორგანოებს, მომხმარებლებსა და სხვა დაინტერესებულ პირებს Unimate-ის ბავშვთა უსაფრთხოების სტანდარტების შესაძლო დარღვევებთან დაკავშირებული ინფორმაციის წარსადგენად.
        </P>

        <KaH3>6. პოლიტიკის განახლების შესახებ</KaH3>
        <P ka>
          Unimate-ს შეუძლია განაახლოს ბავშვთა უსაფრთხოების ეს სტანდარტები, როდესაც ეს აუცილებელია მოქმედ კანონმდებლობაში, მარეგულირებელ მოთხოვნებში, პლატფორმის პოლიტიკაში ან Unimate-ის ბავშვთა უსაფრთხოების პრაქტიკაში ცვლილებების ასახვისთვის.
        </P>
        <P ka>
          სტანდარტების მოქმედი ვერსია გამოქვეყნებულია Unimate-ის ვებგვერდზე და განკუთვნილია საჯარო, მუდმივი ხელმისაწვდომობისთვის ანგარიშის შექმნის ან სისტემაში შესვლის მოთხოვნის გარეშე.
        </P>
      </KaBlock>

      <LegalDivider />

      <EnBlock id="en-child">
        <EnH2>Child Safety Standards</EnH2>

        <EnH3 id="c1">1. Commitment and Zero-Tolerance Policy</EnH3>
        <P>
          Unimate has zero tolerance for child sexual abuse and exploitation (CSAE) and strictly prohibits any content or conduct related to the sexual abuse or exploitation of children on the platform.
        </P>
        <P>
          Unimate is committed to maintaining a platform where child sexual abuse and exploitation are prohibited and where users can report content or conduct that may violate these standards. If child sexual abuse material (CSAM) is identified, such material is subject to removal in accordance with this policy and applicable law.
        </P>

        <EnH3 id="c2">2. Platform Access and Eligibility</EnH3>
        <P>
          Unimate is a social platform intended for students. Account creation requires verification of a valid university email address.
        </P>
        <P>
          The university-email-based access control is intended to restrict access to the university student community. Unimate does not permit the use of the platform for the purpose of child sexual abuse or exploitation and prohibits the sharing, distribution, solicitation, or other engagement with CSAM or other prohibited content related to the sexual exploitation of children.
        </P>

        <EnH3 id="c3">3. Content and Behavior Moderation</EnH3>
        <P>
          Unimate uses content moderation mechanisms on the platform to review content and user activity and to identify violations of the platform&rsquo;s standards.
        </P>
        <P>
          Users have access to an in-app reporting and blocking feature through which they can report content or conduct that they believe violates the platform&rsquo;s standards, including potential CSAE-related content or conduct. Reports are reviewed by Unimate&rsquo;s moderation team, and appropriate action is taken in accordance with the applicable platform standards.
        </P>
        <P>
          Unimate is committed to removing CSAM when it becomes aware of its presence on the platform. Content or conduct that violates the Child Safety Standards may also be subject to moderation measures, including removal or restriction of access.
        </P>

        <EnH3 id="c4">4. Legal Compliance and CSAM Reporting Commitment</EnH3>
        <P>
          Unimate is committed to complying with applicable laws and regulations concerning child safety and child protection.
        </P>
        <P>
          When Unimate becomes aware of confirmed CSAM, it commits to taking appropriate measures to remove the material and, where required by applicable law, report confirmed CSAM to the National Center for Missing &amp; Exploited Children (NCMEC) or the relevant regional authority, including the competent authority in Georgia, in accordance with applicable legal requirements.
        </P>
        <P>
          Unimate is also committed, where required by applicable law, to cooperating with relevant law enforcement authorities or other competent authorities regarding confirmed CSAM and other matters related to child safety.
        </P>

        <EnH3 id="c5">5. Child Safety Point of Contact</EnH3>
        <P>
          Unimate has designated a Child Safety point of contact for notifications and communications concerning CSAE and CSAM, as well as matters related to the enforcement of these standards and relevant review procedures.
        </P>
        <P>Child Safety contact: {EMAIL}</P>
        <P>
          This contact address may be used by relevant government authorities, users, and other interested parties to submit information concerning potential violations of Unimate&rsquo;s Child Safety Standards.
        </P>

        <EnH3 id="c6">6. Policy Update Notice</EnH3>
        <P>
          Unimate may update these Child Safety Standards when necessary to reflect changes in applicable laws, regulatory requirements, platform policies, or Unimate&rsquo;s child safety practices.
        </P>
        <P>
          The current version of these standards is published on the Unimate website and is intended to remain publicly accessible without requiring an account or login.
        </P>
      </EnBlock>
    </LegalLayout>
  )
}

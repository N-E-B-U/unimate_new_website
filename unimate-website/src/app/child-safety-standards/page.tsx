import type { Metadata } from 'next'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Child Safety Standards — Unimate',
  description: 'Unimate\'s child safety standards and commitments to protecting minors on our platform.',
}

export default function ChildSafetyStandardsPage() {
  return (
    <div className="w-full">

      {/* Page hero */}
      <section className="w-full brand-gradient py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl md:text-6xl text-white">Child Safety Standards</h1>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">

        {/* ── Georgian version ─────────────────────────────────────── */}
        <section className="space-y-6 text-gray-700">
          <h2 className="font-display text-3xl md:text-4xl text-brand-navy">ბავშვთა უსაფრთხოების სტანდარტები</h2>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">1. ვალდებულება და ნულოვანი ტოლერანტობის პოლიტიკა</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate-ს აქვს ნულოვანი ტოლერანტობა ბავშვთა სექსუალური ძალადობისა და ექსპლუატაციის მიმართ (CSAE) და პლატფორმაზე მკაცრად კრძალავს ბავშვთა სექსუალურ ძალადობასა და ექსპლუატაციასთან დაკავშირებულ ნებისმიერ კონტენტსა და ქცევას.
            </p>
            <p className="text-base leading-relaxed font-bold">
              Unimate ვალდებულია უზრუნველყოს პლატფორმის ისეთი გარემო, სადაც ბავშვთა სექსუალური ძალადობა და ექსპლუატაცია აკრძალულია და სადაც მომხმარებლებს შეუძლიათ შეატყობინონ პლატფორმას იმ კონტენტის ან ქცევის შესახებ, რომელიც შესაძლოა ამ სტანდარტებს არღვევდეს. ბავშვთა სექსუალური ძალადობის ამსახველი მასალის (CSAM) გამოვლენის შემთხვევაში, ასეთი მასალა ექვემდებარება წაშლას ამ პოლიტიკისა და მოქმედი კანონმდებლობის შესაბამისად.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">2. პლატფორმაზე წვდომა და გამოყენების უფლება</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate არის სოციალური პლატფორმა, რომელიც განკუთვნილია სტუდენტებისთვის. ანგარიშის შექმნისთვის აუცილებელია მოქმედი უნივერსიტეტის ელფოსტის მისამართის დადასტურება.
            </p>
            <p className="text-base leading-relaxed font-bold">
              უნივერსიტეტის ელფოსტაზე დაფუძნებული წვდომის კონტროლი მიზნად ისახავს პლატფორმაზე წვდომის შეზღუდვას უნივერსიტეტის სტუდენტური საზოგადოებით. Unimate არ აძლევს უფლებას პლატფორმის გამოყენებას ბავშვთა სექსუალური ძალადობისა და ექსპლუატაციის მიზნით და კრძალავს CSAM-ის ან ბავშვთა სექსუალურ ექსპლუატაციასთან დაკავშირებული სხვა აკრძალული კონტენტის გაზიარებას, გავრცელებას, მოთხოვნას ან მასთან დაკავშირებულ სხვა ქმედებას.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">3. კონტენტისა და ქცევის მოდერაცია</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate იყენებს პლატფორმაზე არსებულ კონტენტის მოდერაციის მექანიზმებს კონტენტისა და მომხმარებელთა აქტივობის შესაფასებლად და პლატფორმის სტანდარტების დარღვევების გამოსავლენად.
            </p>
            <p className="text-base leading-relaxed font-bold">
              მომხმარებლებს აქვთ აპლიკაციაში ინტეგრირებული შეტყობინებისა და დაბლოკვის ფუნქცია, რომლის საშუალებითაც შეუძლიათ შეატყობინონ Unimate-ს იმ კონტენტის ან ქცევის შესახებ, რომელიც, მათი მოსაზრებით, არღვევს პლატფორმის სტანდარტებს, მათ შორის შესაძლო CSAE-სთან დაკავშირებული კონტენტისა ან ქცევის შესახებ. შეტყობინებებს განიხილავს Unimate-ის მოდერაციის გუნდი და შესაბამისი რეაგირება ხორციელდება მოქმედი პლატფორმის სტანდარტების შესაბამისად.
            </p>
            <p className="text-base leading-relaxed font-bold">
              Unimate ვალდებულია წაშალოს CSAM იმ შემთხვევაში, როდესაც მის არსებობას პლატფორმაზე შეიტყობს. ბავშვთა უსაფრთხოების სტანდარტების დამრღვევი კონტენტი ან ქცევა ასევე შეიძლება დაექვემდებაროს მოდერაციულ ზომებს, მათ შორის წაშლას ან წვდომის შეზღუდვას.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">4. კანონმდებლობასთან შესაბამისობა და CSAM-ის შესახებ შეტყობინების ვალდებულება</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate ვალდებულია დაიცვას ბავშვთა უსაფრთხოებისა და ბავშვთა დაცვის სფეროში მოქმედი შესაბამისი კანონები და რეგულაციები.
            </p>
            <p className="text-base leading-relaxed font-bold">
              როდესაც Unimate მიიღებს ინფორმაციას დადასტურებული CSAM-ის არსებობის შესახებ, იგი ვალდებულებას იღებს, მიიღოს შესაბამისი ზომები მასალის წასაშლელად და, მოქმედი კანონმდებლობით გათვალისწინებულ შემთხვევებში, დადასტურებული CSAM-ის შესახებ შეატყობინოს National Center for Missing &amp; Exploited Children-ს (NCMEC) ან შესაბამის რეგიონულ, მათ შორის საქართველოს კომპეტენტურ, ორგანოს მოქმედი სამართლებრივი მოთხოვნების შესაბამისად.
            </p>
            <p className="text-base leading-relaxed font-bold">
              Unimate ასევე ვალდებულია, მოქმედი კანონმდებლობით გათვალისწინებულ შემთხვევებში, ითანამშრომლოს შესაბამის სამართალდამცავ ორგანოებთან ან სხვა კომპეტენტურ უწყებებთან დადასტურებულ CSAM-სა და ბავშვთა უსაფრთხოებასთან დაკავშირებულ სხვა საკითხებზე.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">5. ბავშვთა უსაფრთხოების საკონტაქტო პირი</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate-ს განსაზღვრული აქვს ბავშვთა უსაფრთხოების საკონტაქტო პირი CSAE-სა და CSAM-თან დაკავშირებული შეტყობინებებისა და კომუნიკაციისთვის, ასევე ამ სტანდარტების აღსრულებისა და შესაბამისი განხილვის პროცედურებთან დაკავშირებული საკითხებისთვის.
            </p>
            <p className="text-base leading-relaxed font-bold">
              ბავშვთა უსაფრთხოების საკონტაქტო მისამართი:{' '}
              <a href="mailto:info@unimate.ge" className="text-brand-magenta hover:underline">
                info@unimate.ge
              </a>
            </p>
            <p className="text-base leading-relaxed font-bold">
              აღნიშნული საკონტაქტო მისამართის გამოყენება შეუძლიათ შესაბამის სახელმწიფო ორგანოებს, მომხმარებლებსა და სხვა დაინტერესებულ პირებს Unimate-ის ბავშვთა უსაფრთხოების სტანდარტების შესაძლო დარღვევებთან დაკავშირებული ინფორმაციის წარსადგენად.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">6. პოლიტიკის განახლების შესახებ</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate-ს შეუძლია განაახლოს ბავშვთა უსაფრთხოების ეს სტანდარტები, როდესაც ეს აუცილებელია მოქმედ კანონმდებლობაში, მარეგულირებელ მოთხოვნებში, პლატფორმის პოლიტიკაში ან Unimate-ის ბავშვთა უსაფრთხოების პრაქტიკაში ცვლილებების ასახვისთვის.
            </p>
            <p className="text-base leading-relaxed font-bold">
              სტანდარტების მოქმედი ვერსია გამოქვეყნებულია Unimate-ის ვებგვერდზე და განკუთვნილია საჯარო, მუდმივი ხელმისაწვდომობისთვის ანგარიშის შექმნის ან სისტემაში შესვლის მოთხოვნის გარეშე.
            </p>
          </div>
        </section>

        {/* ── Divider ──────────────────────────────────────────────── */}
        <div className="border-t border-gray-200" />

        {/* ── English version ──────────────────────────────────────── */}
        <section className="space-y-6 text-gray-700">
          <h2 className="font-display text-3xl md:text-4xl text-brand-navy">Child Safety Standards</h2>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">1. Commitment and Zero-Tolerance Policy</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate has zero tolerance for child sexual abuse and exploitation (CSAE) and strictly prohibits any content or conduct related to the sexual abuse or exploitation of children on the platform.
            </p>
            <p className="text-base leading-relaxed font-bold">
              Unimate is committed to maintaining a platform where child sexual abuse and exploitation are prohibited and where users can report content or conduct that may violate these standards. If child sexual abuse material (CSAM) is identified, such material is subject to removal in accordance with this policy and applicable law.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">2. Platform Access and Eligibility</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate is a social platform intended for students. Account creation requires verification of a valid university email address.
            </p>
            <p className="text-base leading-relaxed font-bold">
              The university-email-based access control is intended to restrict access to the university student community. Unimate does not permit the use of the platform for the purpose of child sexual abuse or exploitation and prohibits the sharing, distribution, solicitation, or other engagement with CSAM or other prohibited content related to the sexual exploitation of children.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">3. Content and Behavior Moderation</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate uses content moderation mechanisms on the platform to review content and user activity and to identify violations of the platform&rsquo;s standards.
            </p>
            <p className="text-base leading-relaxed font-bold">
              Users have access to an in-app reporting and blocking feature through which they can report content or conduct that they believe violates the platform&rsquo;s standards, including potential CSAE-related content or conduct. Reports are reviewed by Unimate&rsquo;s moderation team, and appropriate action is taken in accordance with the applicable platform standards.
            </p>
            <p className="text-base leading-relaxed font-bold">
              Unimate is committed to removing CSAM when it becomes aware of its presence on the platform. Content or conduct that violates the Child Safety Standards may also be subject to moderation measures, including removal or restriction of access.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">4. Legal Compliance and CSAM Reporting Commitment</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate is committed to complying with applicable laws and regulations concerning child safety and child protection.
            </p>
            <p className="text-base leading-relaxed font-bold">
              When Unimate becomes aware of confirmed CSAM, it commits to taking appropriate measures to remove the material and, where required by applicable law, report confirmed CSAM to the National Center for Missing &amp; Exploited Children (NCMEC) or the relevant regional authority, including the competent authority in Georgia, in accordance with applicable legal requirements.
            </p>
            <p className="text-base leading-relaxed font-bold">
              Unimate is also committed, where required by applicable law, to cooperating with relevant law enforcement authorities or other competent authorities regarding confirmed CSAM and other matters related to child safety.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">5. Child Safety Point of Contact</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate has designated a Child Safety point of contact for notifications and communications concerning CSAE and CSAM, as well as matters related to the enforcement of these standards and relevant review procedures.
            </p>
            <p className="text-base leading-relaxed font-bold">
              Child Safety contact:{' '}
              <a href="mailto:info@unimate.ge" className="text-brand-magenta hover:underline">
                info@unimate.ge
              </a>
            </p>
            <p className="text-base leading-relaxed font-bold">
              This contact address may be used by relevant government authorities, users, and other interested parties to submit information concerning potential violations of Unimate&rsquo;s Child Safety Standards.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-black">6. Policy Update Notice</h3>
            <p className="text-base leading-relaxed font-bold">
              Unimate may update these Child Safety Standards when necessary to reflect changes in applicable laws, regulatory requirements, platform policies, or Unimate&rsquo;s child safety practices.
            </p>
            <p className="text-base leading-relaxed font-bold">
              The current version of these standards is published on the Unimate website and is intended to remain publicly accessible without requiring an account or login.
            </p>
          </div>
        </section>

      </article>
      <Footer />
    </div>
  )
}

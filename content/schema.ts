import { especialidades, faq, site } from './lp'

/**
 * JSON-LD montado a partir de content/lp.ts.
 *
 * O FAQPage e o catálogo de especialidades são DERIVADOS do mesmo conteúdo que
 * a página renderiza, então o schema não tem como divergir do que o paciente lê.
 *
 * Só entram dados publicados pela própria clínica (endereço, telefone, horário,
 * responsável técnica, preços de consulta). Nada foi estimado.
 */
export function buildJsonLd() {
  const clinicId = `${site.origin}/#clinic`

  const address = {
    '@type': 'PostalAddress',
    streetAddress: site.endereco.rua,
    addressLocality: site.endereco.cidade,
    addressRegion: site.endereco.uf,
    postalCode: site.endereco.cep,
    addressCountry: 'BR',
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': clinicId,
        name: 'Principal Saúde',
        alternateName: 'Principal Saúde Campinas',
        url: site.url,
        description:
          'Clínica médica popular no Centro de Campinas-SP. Consultas particulares em 21 especialidades, com valores publicados, e exames no mesmo endereço.',
        slogan: 'Atendimento com qualidade e valores acessíveis',
        telephone: site.phoneSchema,
        address,
        areaServed: [
          { '@type': 'City', name: 'Campinas' },
          { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Campinas' },
        ],
        // A clínica não atende plano de saúde: o schema diz isso explicitamente
        // em vez de omitir, porque é a primeira pergunta do FAQ dela.
        isAcceptingNewPatients: true,
        paymentAccepted: 'Particular',
        priceRange: 'R$ 140 a R$ 200',
        sameAs: [site.instagram, site.facebook],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '07:30',
            closes: '17:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '07:30',
            closes: '12:00',
          },
        ],
        availableService: especialidades.map((e) => ({
          '@type': 'MedicalTherapy',
          name: `Consulta com ${e.nome}`,
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Consultas por especialidade',
          itemListElement: especialidades.map((e) => ({
            '@type': 'Offer',
            name: `Consulta com ${e.nome}`,
            price: e.preco,
            priceCurrency: 'BRL',
            availability: 'https://schema.org/InStock',
          })),
        },
        employee: {
          '@type': 'Physician',
          name: 'Dra. Claudia Assis Lima',
          jobTitle: 'Responsável técnica',
          identifier: 'CRM/SP 57597',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${site.url}#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'pt-BR',
        about: { '@id': clinicId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${site.url}#faq`,
        mainEntity: faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.schemaAnswer },
        })),
      },
    ],
  }
}

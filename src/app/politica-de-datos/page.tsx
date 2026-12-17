import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHero } from "@/components/ui/Hero";
import { company } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Política de tratamiento de datos personales",
  description: `Cómo ${company.legalName} recoge, usa, protege y conserva los datos personales, y cómo ejercer sus derechos.`,
  path: "/politica-de-datos",
});

const PUBLICATION_DATE = "2 de diciembre de 2026";
const PRIVACY_EMAIL = company.emails[0];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-heading text-xl text-text-heading">{title}</h2>
      {children}
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="border border-border-default bg-surface-alt p-3 text-text-heading">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell} className="border border-border-default p-3 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PoliticaDeDatosPage() {
  const email = (
    <a href={`mailto:${PRIVACY_EMAIL}`} className="text-teal-700 underline">
      {PRIVACY_EMAIL}
    </a>
  );

  return (
    <>
      <Breadcrumb items={[{ label: "Inicio", href: "/" }, { label: "Política de datos" }]} />
      <PageHero eyebrow="Protección de datos" title="Política de tratamiento de datos personales" />

      <div className="mx-auto max-w-3xl space-y-10 px-6 py-16 text-text-body md:px-10">
        <Section title="1. Responsable del tratamiento">
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Razón social:</strong> {company.legalName}</li>
            <li><strong>NIT:</strong> {company.nit}</li>
            <li>
              <strong>Domicilio y dirección:</strong> {company.address.street}, {company.address.city},{" "}
              {company.address.region}, {company.address.country}
            </li>
            <li><strong>Correo para protección de datos:</strong> {email}</li>
            <li><strong>Teléfono y WhatsApp:</strong> {company.phones[0]}</li>
            <li><strong>Sitio web:</strong> www.gmglobalconstrucciones.co</li>
          </ul>
        </Section>

        <Section title="2. Alcance">
          <p>
            Esta política se aplica a los datos personales de clientes, posibles clientes, personas que piden
            información, proveedores, aspirantes a empleo, contactos de empresas y visitantes del sitio web. Cumple la
            función de informar el tratamiento conforme a la Ley 1581 de 2012 y al Decreto 1074 de 2015.
          </p>
        </Section>

        <Section title="3. Datos que recogemos">
          <Table
            head={["Origen", "Datos"]}
            rows={[
              ["WhatsApp", "Número, nombre de perfil, mensajes, fotos y documentos que usted envíe, fecha y hora"],
              ["Formulario inicial del chat: persona natural", "Nombre completo, tipo y número de documento, ciudad o zona, correo, servicio de interés y necesidad"],
              ["Formulario inicial del chat: empresa o constructora", "Razón social, NIT, nombre y cargo del contacto, ciudad o zona, correo, servicio de interés y necesidad"],
              ["Formularios del sitio web", "Datos de identificación y contacto y detalles de la solicitud de cotización, inspección o alianza"],
              ["Navegación en el sitio web", "Datos de uso y cookies de herramientas de medición y publicidad, solo si usted las acepta en el aviso de cookies y cuando estén activas"],
              ["Relación comercial o postulación", "Información necesaria para cotizar, contratar, facturar o evaluar una hoja de vida"],
            ]}
          />
        </Section>

        <Section title="4. Datos sensibles y menores de edad">
          <p>
            No pedimos datos sensibles, como salud, biometría, religión, orientación sexual o afiliación política. Le
            solicitamos no enviarlos. Si en algún caso fueran necesarios, responder será facultativo y pediremos
            autorización expresa.
          </p>
          <p>
            Nuestros servicios están dirigidos a personas mayores de edad. No recogemos de forma intencional datos de
            niños, niñas o adolescentes. Sus derechos los ejercen quienes estén facultados para representarlos.
          </p>
        </Section>

        <Section title="5. Para qué usamos sus datos">
          <ul className="list-disc space-y-1 pl-5">
            <li>Atender solicitudes, responder preguntas y entregar información de la empresa y sus servicios.</li>
            <li>Identificarle y verificar la información que declara, y clasificar su solicitud para asignarla a quien deba atenderla.</li>
            <li>Programar visitas, elaborar cotizaciones y propuestas, y hacer seguimiento.</li>
            <li>Celebrar y ejecutar contratos, facturar, pagar y cumplir obligaciones contables, tributarias, laborales y de seguridad y salud en el trabajo.</li>
            <li>Gestionar proveedores y procesos de selección de personal.</li>
            <li>Atender consultas, reclamos y requerimientos de autoridades.</li>
            <li>Conservar la seguridad de nuestros sistemas y medir el uso del sitio web.</li>
            <li>Enviar información comercial y publicidad, solo si usted lo autoriza aparte.</li>
          </ul>
        </Section>

        <Section title="6. Autorización">
          <p>
            Pedimos su autorización previa, expresa e informada antes de tratar sus datos, salvo en los casos en que la
            ley no la exige. Puede darla respondiendo la pregunta en el chat de WhatsApp, marcando la casilla de un
            formulario web, por escrito o por otro medio que permita demostrarla. Conservamos prueba de la autorización
            que usted nos dé.
          </p>
          <p>
            Si no autoriza, el formulario inicial del chat no le pedirá datos. Podrá comunicarse con nosotros por
            nuestros otros canales de contacto.
          </p>
        </Section>

        <Section title="7. Publicidad y comunicaciones comerciales">
          <ul className="list-disc space-y-1 pl-5">
            <li>La autorización para recibir publicidad es <strong>opcional y separada</strong>. Negarla no afecta la atención ni la contratación.</li>
            <li>Puede retirarla en cualquier momento escribiendo <strong>BAJA</strong> en el chat o al correo indicado en el numeral 1.</li>
            <li>La publicidad se envía de lunes a viernes de 7:00 a.m. a 7:00 p.m. y los sábados de 8:00 a.m. a 3:00 p.m., nunca en domingos ni festivos, conforme a la Ley 2300 de 2023.</li>
          </ul>
        </Section>

        <Section title="8. Atención automatizada">
          <p>
            El chat puede responder con mensajes automáticos, un formulario y, cuando esté activo, un asistente de
            inteligencia artificial basado en información aprobada por la empresa. Puede pedir la atención de un asesor.
            Antes de la transferencia, el chat puede solicitarle los datos obligatorios que falten. La clasificación
            automática sirve para organizar la atención y un asesor puede corregirla.
          </p>
        </Section>

        <Section title="9. Con quién compartimos los datos">
          <p>
            No vendemos sus datos. Pueden tratarlos por cuenta nuestra proveedores de tecnología, bajo deberes de
            confidencialidad y seguridad, y solo para las finalidades de esta política:
          </p>
          <Table
            head={["Proveedor o tipo", "Para qué"]}
            rows={[
              ["Meta (WhatsApp)", "Enviar y recibir mensajes"],
              ["Proveedor de alojamiento del sistema de atención", "Almacenar y operar la información"],
              ["Proveedor de correo (Resend)", "Enviar correos del sistema y avisos de formularios"],
              ["Proveedor de inteligencia artificial (OpenAI), cuando esté activo", "Generar respuestas y clasificar solicitudes"],
              ["Herramientas de medición y publicidad del sitio web (Google, Meta), cuando estén activas", "Medir visitas y campañas"],
              ["Contadores, asesores y autoridades competentes", "Cumplir obligaciones legales y contractuales"],
            ]}
          />
          <p>
            Algunos de estos proveedores guardan o procesan información fuera de Colombia. Al autorizar el tratamiento,
            usted autoriza de forma expresa esa transmisión o transferencia internacional para las finalidades
            descritas.
          </p>
        </Section>

        <Section title="10. Seguridad">
          <p>
            Aplicamos medidas técnicas y administrativas razonables, como acceso por usuario y rol, protección de las
            cuentas y registro de las actuaciones sobre la información. Ningún sistema elimina todo riesgo.
            Gestionaremos y reportaremos los incidentes de seguridad como lo exija la ley.
          </p>
        </Section>

        <Section title="11. Conservación">
          <Table
            head={["Información", "Tiempo de conservación"]}
            rows={[
              ["Solicitudes y conversaciones que no terminan en contrato", "Hasta 2 años desde el último contacto"],
              ["Clientes y proveedores", "Mientras dure la relación y 10 años más"],
              ["Hojas de vida de aspirantes no contratados", "Hasta 1 año"],
              ["Autorizaciones y su retiro", "Mientras se conserven los datos y el tiempo necesario para demostrarlas"],
            ]}
          />
          <p>
            Cumplido el plazo, suprimimos o anonimizamos los datos, salvo que una obligación legal o contractual exija
            conservarlos.
          </p>
        </Section>

        <Section title="12. Sus derechos">
          <ul className="list-disc space-y-1 pl-5">
            <li>Conocer, actualizar y rectificar sus datos.</li>
            <li>Pedir prueba de la autorización.</li>
            <li>Saber qué uso se ha dado a sus datos.</li>
            <li>Revocar la autorización o pedir la supresión, cuando no exista un deber legal o contractual de conservarlos.</li>
            <li>Acceder gratuitamente a sus datos.</li>
            <li>Presentar quejas ante la Superintendencia de Industria y Comercio, después de agotar la consulta o el reclamo ante nosotros.</li>
          </ul>
        </Section>

        <Section title="13. Cómo ejercerlos">
          <p>
            La <strong>gerencia de {company.legalName}</strong> atiende las peticiones, consultas y reclamos. Escriba a{" "}
            {email} o radíquelos en la {company.address.street}, {company.address.city}. Indique su nombre, documento,
            datos de respuesta, lo que solicita y los documentos de soporte. Si actúa por otra persona, acredite esa
            facultad. Podremos verificar su identidad antes de responder.
          </p>
          <Table
            head={["Trámite", "Respuesta", "Si no alcanza el plazo"]}
            rows={[
              ["Consulta", "Máximo 10 días hábiles desde el recibo", "Le informamos el motivo y la nueva fecha: hasta 5 días hábiles más"],
              ["Reclamo (corrección, actualización, supresión, revocatoria o incumplimiento)", "Máximo 15 días hábiles desde el día siguiente al recibo", "Le informamos el motivo y la nueva fecha: hasta 8 días hábiles más"],
            ]}
          />
          <p>
            Si el reclamo está incompleto, le pediremos completarlo dentro de los 5 días siguientes a su recibo. Si
            pasan 2 meses sin respuesta, se entenderá desistido. Si no somos competentes, lo trasladaremos en máximo 2
            días hábiles y le informaremos. Con el reclamo completo, marcaremos el registro como «reclamo en trámite» en
            máximo 2 días hábiles, hasta resolverlo.
          </p>
        </Section>

        <Section title="14. Vigencia y cambios">
          <p>
            Esta política rige desde su publicación, el <strong>{PUBLICATION_DATE}</strong>. Las bases de datos se
            mantienen durante los plazos del numeral 11. Los cambios sustanciales se comunicarán de forma eficaz antes
            de aplicarlos. Si cambian las finalidades, pediremos una nueva autorización cuando corresponda.
          </p>
        </Section>
      </div>
    </>
  );
}

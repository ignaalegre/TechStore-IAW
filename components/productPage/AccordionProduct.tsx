import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface AccordionProductProps {
  productDescription: string | undefined;
}

export default function AccordionProduct({
  productDescription,
}: AccordionProductProps) {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue="item-1"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger className="font-light font-mono text-muted-foreground">
          Información del producto
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance text-gray-600 dark:text-gray-400">
          <p>{productDescription}</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className="font-light font-mono text-muted-foreground">
          Detalles de Envio
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance text-gray-600 dark:text-gray-400">
          <p>
            Realizamos envíos a todo el territorio argentino a través del
            servicio de Correo Argentino, garantizando una cobertura amplia y
            confiable. Todos los pedidos son preparados cuidadosamente en un
            plazo de 24 a 48 horas hábiles desde la confirmación del pago.
          </p>
          <p>
            Una vez despachado, el envío puede demorar entre 7 y 10 días hábiles
            en llegar a destino, dependiendo de la ubicación del comprador y la
            demanda del servicio postal. Podrás seguir el estado de tu envío
            mediante un número de seguimiento que te enviaremos por correo
            electrónico.
          </p>
          <p>
            El costo del envío corre por cuenta del cliente y se calculará
            automáticamente al momento de realizar la compra, según el destino
            seleccionado. Sin embargo, los pedidos cuyo monto total sea igual o
            superior a $99.999 recibirán el envío sin cargo, como cortesía de
            nuestra tienda.
          </p>
          <p>
            Es importante tener en cuenta que los plazos mencionados son
            estimaciones y pueden variar por razones ajenas a nuestra empresa,
            como demoras del correo o condiciones climáticas adversas. Siempre
            haremos nuestro mayor esfuerzo para que tu pedido llegue lo antes
            posible y en perfectas condiciones.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger className="font-mono font-light text-muted-foreground">
          Politica de Devoluciones
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance text-gray-600 dark:text-gray-400">
          <p>
            En nuestra tienda, la satisfacción del cliente es una prioridad. Por
            eso, ofrecemos una política de devolución válida por 30 días desde
            la fecha de recepción del producto. Si por cualquier motivo no estás
            conforme con tu compra, podés solicitar la devolución del producto
            en su estado original, sin uso y con el empaque correspondiente.
          </p>
          <p>
            Para iniciar el proceso de devolución, simplemente comunicate con
            nuestro equipo de atención al cliente indicando tu número de pedido
            y el motivo de la devolución. Una vez aprobada, te proporcionaremos
            las instrucciones necesarias para enviarnos el producto.
          </p>
          <p>
            Los costos asociados al envío de la devolución estarán a cargo del
            cliente, salvo en los casos en que el producto recibido tenga
            defectos de fabricación o no coincida con lo solicitado. En tales
            situaciones, nos haremos responsables de los gastos
            correspondientes.
          </p>
          <p>
            Una vez recibido el artículo devuelto y verificado su estado,
            procederemos al reintegro del monto abonado en un plazo máximo de 48
            horas hábiles. Este reembolso se realizará utilizando el mismo medio
            de pago con el que se efectuó la compra.
          </p>
          <p>
            Te recordamos que no se aceptarán devoluciones de productos que
            hayan sido usados, dañados por el cliente o que no cuenten con su
            embalaje original. Para más detalles, consultá nuestros Términos y
            Condiciones.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

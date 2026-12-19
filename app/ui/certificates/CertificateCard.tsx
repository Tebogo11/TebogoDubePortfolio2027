import Image from "next/image";
import {
  certificateCardClass,
  certificateShadow,
} from "@/app/ui/certificates/certificateStyles";

type CertificateCardProps = {
  src: string;
  alt: string;
};

const CertificateCard = ({ src, alt }: CertificateCardProps) => {
  return (
    <div
      className={certificateCardClass}
      style={{ boxShadow: certificateShadow }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, 33vw"
        className="object-contain"
      />
    </div>
  );
};

export default CertificateCard;

import CertificateCard from "@/app/ui/certificates/CertificateCard";
import InProgressCertificate, {
  type InProgressCertificateProps,
} from "@/app/ui/certificates/InProgressCertificate";
import PagePrompt from "../ui/generic/pagePrompt";

const certificates: { url: string; label: string; year: number }[] = [
  { url: "/certicates/WebDeveloper.jpg", label: "Web Developer", year: 2021 },
  { url: "/certicates/React.jpg", label: "React", year: 2026 },
  { url: "/certicates/ReactNative.jpg", label: "React Native", year: 2021 },
  { url: "/certicates/NextJs.jpg", label: "Next.js", year: 2026 },
];

const inProgress: InProgressCertificateProps[] = [
  {
    title: "PortSwigger",
    status: "currently in progress",
    progress: 40,
  },
];

const Certificates = () => {
  return (
    <div className="py-3">
      <PagePrompt
        path="C:/tebogo/certificates"
        command="cat ./certificates"
        line="This is where i trained myself."
      />
      <div className="grid grid-cols-1 items-start gap-x-8 gap-y-10 px-1 pt-4 pr-4 pb-4 md:grid-cols-2 lg:grid-cols-3">
        {certificates
          .sort((a, b) => b.year - a.year)
          .map((certificate) => (
            <CertificateCard
              key={certificate.url}
              src={certificate.url}
              alt={`${certificate.label} certificate`}
            />
          ))}
        {inProgress.map((item) => (
          <InProgressCertificate key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Certificates;

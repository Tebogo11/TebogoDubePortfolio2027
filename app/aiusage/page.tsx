import AIUsagePage from "../ui/aiusage/AIUsage";
import PagePrompt from "../ui/generic/pagePrompt";

const AIUsage = () => {
  return (
    <div className="py-3">
      <PagePrompt
        path="C:/tebogo/reports"
        command="cat ./aiusage"
        line="How AI changed my workflow."
      />
      <AIUsagePage />
    </div>
  );
};

export default AIUsage;

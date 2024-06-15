import {
<<<<<<<< HEAD:micro-ui/web/micro-ui-internals/packages/modules/submissions/src/pages/employee/SubmissionsSearch.js
    Header,
    InboxSearchComposer
  } from "@egovernments/digit-ui-react-components";
  import React, { useState, useEffect } from "react";
  import { useTranslation } from "react-i18next";
  import { searchconfig } from "../../configs/submissionsSearchConfig";
  
  const defaultSearchValues = {
    individualName: "",
    mobileNumber: "",
    IndividualID: ""
  };
========
  Header,
  InboxSearchComposer
} from "@egovernments/digit-ui-react-components";
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { searchconfig } from "../../configs/casesSearchConfig";
>>>>>>>> pucar:micro-ui/web/micro-ui-internals/packages/modules/cases/src/pages/employee/CasesSearch.js

const defaultSearchValues = {
  individualName: "",
  mobileNumber: "",
  IndividualID: ""
};

<<<<<<<< HEAD:micro-ui/web/micro-ui-internals/packages/modules/submissions/src/pages/employee/SubmissionsSearch.js
  const SubmissionsSearch = () => {
    const { t } = useTranslation();
    const [defaultValues, setDefaultValues] = useState(defaultSearchValues); // State to hold default values for search fields
    const indConfigs = searchconfig();
========
>>>>>>>> pucar:micro-ui/web/micro-ui-internals/packages/modules/cases/src/pages/employee/CasesSearch.js


<<<<<<<< HEAD:micro-ui/web/micro-ui-internals/packages/modules/submissions/src/pages/employee/SubmissionsSearch.js
    return (
      <React.Fragment>
        <Header >{t(indConfigs?.label)}</Header> 
        <div className="inbox-search-wrapper">
          {/* Pass defaultValues as props to InboxSearchComposer */}
          <InboxSearchComposer configs={indConfigs} defaultValues={defaultValues}></InboxSearchComposer>
        </div>
      </React.Fragment>
    );
  };
  export default SubmissionsSearch;
========
const CasesSearch = () => {
  const { t } = useTranslation();
  const [defaultValues, setDefaultValues] = useState(defaultSearchValues); // State to hold default values for search fields
  const indConfigs = searchconfig();

  useEffect(() => {
    // Set default values when component mounts
    setDefaultValues(defaultSearchValues);
  }, []);

  return (
    <React.Fragment>
      <Header >{t(indConfigs?.label)}</Header>
      <div className="inbox-search-wrapper">
        {/* Pass defaultValues as props to InboxSearchComposer */}
        <InboxSearchComposer configs={indConfigs} defaultValues={defaultValues}></InboxSearchComposer>
      </div>
    </React.Fragment>
  );
};
export default CasesSearch;
>>>>>>>> pucar:micro-ui/web/micro-ui-internals/packages/modules/cases/src/pages/employee/CasesSearch.js

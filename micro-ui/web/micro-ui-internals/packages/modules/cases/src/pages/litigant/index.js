import { AppContainer, BreadCrumb, PrivateRoute } from "@egovernments/digit-ui-react-components";
import React from "react";
import { useTranslation } from "react-i18next";
import { Switch } from "react-router-dom";
import JoinCaseHome from "./JoinCaseHome";
import caseAndFilingSearch from "../employee/CaseAndFilingSearch";
import CasesResponse from "./CasesResponse";
import CasesCreate from "./CasesCreate";
import CasesSearch from "./CasesSearch";
<<<<<<<< HEAD:micro-ui/web/micro-ui-internals/packages/modules/cases/src/pages/litigant/index.js
const bredCrumbStyle = { maxWidth: "min-content" };
========
import JoinCaseHome from "./JoinCaseHome";
import AdvocateRegistration from "./advocateRegistration";
const bredCrumbStyle = { maxWidth: "min-content" };
import SearchCase from "./SearchCase";
import AdvocateMain from "../advocate/AdvocateMain";
import Vakalath from "../advocate/Vakalath";
import AdvocateEsign from "../advocate/AdvocateEsign";
import AdvocatePayment from "../advocate/AdovactePayment";
import AdvocateJoinCase from "../advocate/AdvocateJoinCase";
import AdvocateJoinSucess from "../advocate/AdvocateJoinSucess";
import CaseAndFilingSearch from "./CaseAndFilingSearch";
import LitigantSucess from "./LitigantSuccess";
>>>>>>>> pucar:micro-ui/web/micro-ui-internals/packages/modules/cases/src/pages/employee/index.js
const ProjectBreadCrumb = ({ location }) => {
  const { t } = useTranslation();
  const crumbs = [
    {
      path: `/${window?.contextPath}/litigant`,
      content: t("HOME"),
      show: true,
    },
    {
      path: `/${window?.contextPath}/litigant`,
      content: t(location.pathname.split("/").pop()),
      show: true,
    },
  ];
  return <BreadCrumb crumbs={crumbs} spanStyle={bredCrumbStyle} />;
};

const App = ({ path, stateCode, userType, tenants }) => {
  return (
    <Switch>
      <AppContainer className="ground-container">
        <React.Fragment>
          <ProjectBreadCrumb location={location} />
        </React.Fragment>
<<<<<<<< HEAD:micro-ui/web/micro-ui-internals/packages/modules/cases/src/pages/litigant/index.js
        <PrivateRoute path={`${path}/join-case`} component={() => <JoinCaseHome></JoinCaseHome>} />
      </AppContainer>
    </Switch>
========
        <PrivateRoute path={`${path}/cases-response`} component={() => <CasesResponse></CasesResponse>} />
        <PrivateRoute path={`${path}/cases-create`} component={() => <CasesCreate />} />
        <PrivateRoute path={`${path}/cases-search`} component={() => <CasesSearch></CasesSearch>} />
        <PrivateRoute path={`${path}/join-case`} component={() => <JoinCaseHome />} />
        <PrivateRoute path={`${path}/join-case-litigant`} component={() => <AdvocateRegistration></AdvocateRegistration>} />
        <PrivateRoute path={`${path}/search-case`} component={() => <SearchCase />} />
        <PrivateRoute path={`${path}/join-case-advocate`} component={() => <AdvocateMain />} />
        <PrivateRoute path={`${path}/advocate-vakalath`} component={() => <Vakalath />} />
        <PrivateRoute path={`${path}/advocate-esign`} component={() => <AdvocateEsign />} />
        <PrivateRoute path={`${path}/advocate-payment`} component={() => <AdvocatePayment />} />
        <PrivateRoute path={`${path}/advocate-join-case`} component={() => <AdvocateJoinCase />} />
        <PrivateRoute path={`${path}/advocate-join-success`} component={() => <AdvocateJoinSucess />} />
        <PrivateRoute path={`${path}/case-filing-search`} component={() => <CaseAndFilingSearch></CaseAndFilingSearch>} />
        <PrivateRoute path={`${path}/litigant-success`} component={() => <LitigantSucess></LitigantSucess>} />
      </AppContainer >
    </Switch >
>>>>>>>> pucar:micro-ui/web/micro-ui-internals/packages/modules/cases/src/pages/employee/index.js
  );
};

export default App;

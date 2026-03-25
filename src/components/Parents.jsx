// import React, { useState } from "react";
// import ReturnAssetForm from "./ReturnAssetForm";
// import RequestTable from "./RequestTable";

// export default function AssetPage() {
//   const [requests, setRequests] = useState([]);

//   const addRequest = (newRequest) => {
//     setRequests((prev) => [...prev, newRequest]);
//   };

//   return (
//     <div>
//       <ReturnAssetForm onSubmit={addRequest} />
//       <RequestTable externalData={requests} />
//     </div>
//   );
// }
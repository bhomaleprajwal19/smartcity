import React from 'react';
import FetchComplaint from "../../useraction/page";

const Id = ({ params }) => {
  return (
    <div>
     <FetchComplaint id={params.id} />
    </div>
  );
};

export default Id;

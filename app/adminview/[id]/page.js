import React from 'react';
import FetchComplaint from "../../adminaction/page";

const Id = ({ params }) => {
  return (
    <div>
     <FetchComplaint id={params.id} />
    </div>
  );
};

export default Id;

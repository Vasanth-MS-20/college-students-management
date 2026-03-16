import React, { useState } from "react"
import AddMarkForm from "./AddMarkForm";

const AddMarkModal = () => {
    const modalId = `add-mark`

    const [hideErrors, setHideErrors] = useState(false)

    function handleModalClose() {
        const btn: HTMLButtonElement | null = document.querySelector(`#${modalId} [data-bs-dismiss="modal"]`);
        if (btn) {
          btn.click(); 
        }
    }

  return (
    <>
        <button type="button" onClick={()=> setHideErrors((p) => !p)} className="btn btn-sm btn-primary px-3" data-bs-toggle="modal"  data-bs-target={`#${modalId}`}>
            Add User
        </button>

        <div className="modal fade" id={modalId} tabIndex={-1} aria-labelledby="addUserModalLabel" >
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-header">
                    <h1 className="modal-title fs-5" id="exampleModalLabel">Add</h1>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                    <AddMarkForm  onSuccess={handleModalClose} hideErrors={hideErrors} />
                </div>
            
            </div>
        </div>
        </div>
    </>
  )
}

export default React.memo(AddMarkModal)

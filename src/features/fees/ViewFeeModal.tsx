import { type Fee } from "./fee.types"

type Props = {
  fee: Fee
}

const ViewFeeModal = ({ fee }: Props) => {

  return (
    <>
      <button
        className="btn btn-sm btn-info"
        data-bs-toggle="modal"
        data-bs-target={`#viewFee${fee.id}`}
      >
        View
      </button>

      <div className="modal fade" id={`viewFee${fee.id}`}>

        <div className="modal-dialog">

          <div className="modal-content">

            <div className="modal-header">
              <h5>Fee Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>

            <div className="modal-body">

              <div className="card p-3">

                <p><b>Student Id:</b> {fee.id}</p>
                <p><b>Total Fee:</b> {fee.totalAmount}</p>
                <p><b>Paid:</b> {fee.paidAmount}</p>
                <p><b>Due:</b> {fee.dueAmount}</p>
                <p><b>Status:</b> {fee.paymentStatus}</p>

              </div>

              <hr />

              <h6>Transaction History</h6>

              {fee.paymentDates.map((payment, index) => (

                <div
                  key={index}
                  className="card p-2 mb-2 d-flex flex-row justify-content-between"
                >
                  <span>₹ {payment.amount}</span>
                  <span>{payment.date}</span>
                </div>

              ))}

            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default ViewFeeModal
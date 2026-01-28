import { useRef } from "react";

function EditNameModal({ displayName, setDisplayName }) {
  const dialogRef = useRef(null);

  function openModal() {
    dialogRef.current.showModal();
  }

  function closeModal() {
    dialogRef.current.close();
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newName = event.target.elements.newName.value.trim();

    if (!newName) {
      // simple JS validation
      return;
    }

    setDisplayName(newName);
    closeModal();
  }

  return (
    <>
      <button
        type="button"
        className="header__editname-button"
        onClick={openModal}
      >
        Edit Name
      </button>

      <dialog ref={dialogRef} className="modal">
        <form method="dialog" className="modal__form" onSubmit={handleSubmit}>
          <h2 className="modal__title">Edit Display Name</h2>

          <label htmlFor="newName">Your name</label>
          <input
            id="newName"
            name="newName"
            type="text"
            defaultValue={displayName}
          />

          <div className="modal__actions">
            <button type="submit" className="button-primary">
              Save
            </button>

            <button
              type="button"
              className="button-secondary"
              onClick={closeModal}
            >
              Cancel
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export default EditNameModal;

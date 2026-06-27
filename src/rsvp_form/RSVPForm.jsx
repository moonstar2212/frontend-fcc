"use client";

import { useActionState } from "react";

const rsvpAction = (prevState, formData) => {
  const name = formData.get("name");
  const email = formData.get("email");
  const attendees = formData.get("attendees");
  const dietary = formData.get("dietary") || "None";
  const guests = formData.get("guests") ? "Yes" : "No";

  return {
    isSubmitted: true,
    name,
    email,
    attendees,
    dietary,
    guests,
  };
};

export const EventRSVPForm = () => {
  const [state, formAction, isPending] = useActionState(rsvpAction, {
    isSubmitted: false,
  });
  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h2 className="text-xl font-bold text-center">Event RSVP Form</h2>

      <form action={formAction} className="flex flex-col gap-3">
        <label className="flex flex-col font-medium">
          Name:
          <input
            type="text"
            name="name"
            required
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col font-medium">
          Email:
          <input
            type="email"
            name="email"
            required
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col font-medium">
          Number of attendees:
          <input
            type="number"
            name="attendees"
            min="1"
            required
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col font-medium">
          Dietary preferences (Optional):
          <input
            type="text"
            name="dietary"
            className="border p-2 rounded"
            placeholder="e.g. Vegetarian"
          />
        </label>

        <label className="flex items-center gap-2 font-medium">
          <input type="checkbox" name="guests" className="w-4 h-4" />
          Bringing additional guests?
        </label>

        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-500 text-white p-2 rounded font-bold hover:bg-blue-600 disabled:bg-gray-400 cursor-pointer"
        >
          {isPending ? "Submitting..." : "Submit RSVP"}
        </button>
      </form>

      {state.isSubmitted && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded">
          <h3 className="text-lg font-bold text-green-700">RSVP Submitted!</h3>
          <p>
            <strong>Name:</strong> {state.name}
          </p>
          <p>
            <strong>Email:</strong> {state.email}
          </p>
          <p>
            <strong>Number of attendees:</strong> {state.attendees}
          </p>
          <p>
            <strong>Dietary preferences:</strong> {state.dietary}
          </p>
          <p>
            <strong>Bringing additional guests:</strong> {state.guests}
          </p>
        </div>
      )}
    </div>
  );
};

export default EventRSVPForm;

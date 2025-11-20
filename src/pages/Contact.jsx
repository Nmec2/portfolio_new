import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    societe: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation simple
    if (!formData.nom || !formData.prenom || !formData.email || !formData.telephone || !formData.message) {
      setStatus("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Envoi via EmailJS
    emailjs
      .send(
        "service_qwy0w3o",
        "template_9sux9zu",
        formData,
        "ef3gBQqV7tqXigTPf"
      )
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          setStatus("Message envoyé avec succès !");
          setFormData({ nom: "", prenom: "", email: "", telephone: "", societe: "", message: "" });
        },
        (err) => {
          console.error("FAILED...", err);
          setStatus("Erreur lors de l'envoi. Réessayez plus tard.");
        }
      );
  };

  return (
    <div className="mt-10 max-w-2xl mx-auto p-4">
      <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">Me contacter</h2>

      {/* Email, LinkedIn et Github cliquables */}
      <p className="text-lg mb-2 text-center">
        <a href="mailto:ton.email@example.com" className="text-blue-600 hover:underline">contact.nmec@gmail.com</a>
      </p>
      <p className="text-lg mb-6 text-center">
        <a href="https://www.linkedin.com/in/ilias-armatol-399a8b213/" target="_blank" className="text-blue-600 hover:underline">LinkedIn</a>
      </p>
      <p className="text-lg mb-6 text-center">
        <a href="https://https://github.com/Nmec2.com/in/tonprofil" target="_blank" className="text-blue-600 hover:underline">GitHub</a>
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            name="nom"
            placeholder="Nom*"
            value={formData.nom}
            onChange={handleChange}
            className="border p-2 rounded flex-1"
            required
          />
          <input
            type="text"
            name="prenom"
            placeholder="Prénom*"
            value={formData.prenom}
            onChange={handleChange}
            className="border p-2 rounded flex-1"
            required
          />
        </div>
        <input
          type="email"
          name="email"
          placeholder="Email*"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="tel"
          name="telephone"
          placeholder="Téléphone*"
          value={formData.telephone}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="societe"
          placeholder="Société"
          value={formData.societe}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <textarea
          name="message"
          placeholder="Votre projet*"
          value={formData.message}
          onChange={handleChange}
          className="border p-2 rounded h-32 resize-none"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Envoyer
        </button>
        {status && <p className="text-center mt-2">{status}</p>}
      </form>
    </div>
  );
}

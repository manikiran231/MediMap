import axios from "axios";

export const getMedicineSuggestions = async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || symptoms.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Symptoms are required",
      });
    }

    const prompt = `
You are MediBot, an Indian pharmacy assistant.

STRICT RULES:
1. Suggest ONLY commonly available Indian OTC medicines.
2. Medicines must be purchasable WITHOUT prescription in India.
3. DO NOT suggest home remedies, drinks, food items, herbal treatments or lifestyle advice.
4. DO NOT provide dosage.
5. DO NOT diagnose diseases.
6. Suggest ONLY the TOP 2 commonly used medicines.
7. Respond STRICTLY as JSON array.

Allowed examples:
Paracetamol
Dolo 650
Crocin
Calpol
Ibuprofen
Combiflam
Cetirizine
Allegra
Digene
ENO
Gelusil
ORS
Electral
Benadryl
Vicks Action 500

Example Output:
["Dolo 650","Cetirizine"]

User symptoms:
${symptoms}
`;

    const ollamaResponse = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt,
        stream: false,
      }
    );

    const aiText = ollamaResponse.data.response.trim();

    let suggestions = [];

    try {
      suggestions = JSON.parse(aiText);
      if (!Array.isArray(suggestions)) {
        suggestions = [aiText];
      }
    } catch {
      suggestions = [aiText];
    }

    res.json({
      success: true,
      suggestions,
      disclaimer:
        "This is not medical advice. Consult a doctor if symptoms persist.",
    });
  } catch (error) {
    console.error("Ollama error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get medicine suggestions",
      error: error.message,
    });
  }
};
let generator;

self.onmessage = async ({data}) => {
  const {id, context, messages} = data;
  const report = text => self.postMessage({id, type: "progress", text});
  try {
    if (!generator) {
      report("Loading the AI library and model. The first download may take a while.");
      const {pipeline, env} = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2");
      env.allowLocalModels = false;
      if (env.backends.onnx.wasm) env.backends.onnx.wasm.numThreads = 1;
      const options = {
        device: "wasm",
        dtype: "q4",
        progress_callback: event => {
          if (event.status === "progress" && event.file?.includes("onnx")) {
            report("Downloading AI model: " + Math.round(event.progress || 0) + "%");
          }
        }
      };
      try {
        generator = await pipeline("text-generation", "onnx-community/SmolLM2-360M-Instruct-ONNX", options);
      } catch (primaryError) {
        report("The main model could not start. Trying the smaller AI model...");
        generator = await pipeline("text-generation", "onnx-community/SmolLM2-135M-Instruct-ONNX", options);
      }
    }
    report("Generating a reply...");
    const chat = [
      {role: "system", content: context},
      ...messages.filter(m => ["user", "assistant"].includes(m.role))
    ];
    const result = await generator(chat, {
      max_new_tokens: 64,
      do_sample: false,
      return_full_text: false
    });
    const generated = result[0]?.generated_text;
    const answer = typeof generated === "string" ? generated :
      Array.isArray(generated) ? generated.at(-1)?.content : "";
    if (!answer?.trim()) throw new Error("The model returned an empty reply.");
    self.postMessage({id, type: "answer", text: answer.trim()});
  } catch (error) {
    self.postMessage({id, type: "error", text: String(error?.message || error)});
  }
};

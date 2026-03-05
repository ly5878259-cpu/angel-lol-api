import fetch from "node-fetch";

export default async function handler(req, res) {
  const startTime = Date.now();
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ status: "error", key: null, time_taken: "0 seconds", message: "Missing url parameter" });
  }

  const apiKey = "FREE_DNbsrMb-IejyoOGcuVhR3lEihHk9oQ-7mYUf_fq0IIk"; // API 1 key
  const api1Url = `http://ace-bypass.com/api/bypass?url=${encodeURIComponent(url)}&apikey=${apiKey}`;
  const api2Url = `http://5.39.63.207:2906/api/bypass?url=${encodeURIComponent(url)}`; // no key

  let result = null;

  // Try API 1 first
  try {
    const response1 = await fetch(api1Url);
    const data1 = await response1.json();

    if (response1.ok && data1) {
      result = data1.result || data1; // assume the API returns something in "result" field
    } else {
      throw new Error("API 1 failed");
    }
  } catch (err) {
    // Try API 2 (no key)
    try {
      const response2 = await fetch(api2Url);
      const data2 = await response2.json();

      if (response2.ok) {
        result = data2.result || data2;
      } else {
        throw new Error("UNSOPPRT LINK");
      }
    } catch (err2) {
      const timeTaken = ((Date.now() - startTime) / 1000).toFixed(2) + " seconds";
      return res.status(500).json({ status: "error", key: null, time_taken: timeTaken });
    }
  }

  const timeTaken = ((Date.now() - startTime) / 1000).toFixed(2) + " seconds";
  return res.status(200).json({ status: "success", key: result, time_taken: timeTaken });
}

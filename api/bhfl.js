import { Hono } from "hono";
import { handle } from "hono/vercel";

const app = new Hono().basePath("/api");

// Helper function to process the data array
function processData(data) {
  const result = {
    is_success: true,
    user_id: "john_doe_17091999", // Replace with your actual details
    email: "john@xyz.com", // Replace with your actual email
    roll_number: "ABCD123", // Replace with your actual roll number
    odd_numbers: [],
    even_numbers: [],
    alphabets: [],
    special_characters: [],
    sum: "0",
    concat_string: "",
  };

  let numSum = 0;
  let alphabetChars = [];

  try {
    for (const item of data) {
      const str = String(item);

      // Check if it's a number
      if (!isNaN(str) && !isNaN(parseFloat(str)) && str.trim() !== "") {
        const num = parseInt(str);
        numSum += num;

        if (num % 2 === 0) {
          result.even_numbers.push(str);
        } else {
          result.odd_numbers.push(str);
        }
      }
      // Check if it's alphabetic characters
      else if (/^[a-zA-Z]+$/.test(str)) {
        result.alphabets.push(str.toUpperCase());

        // Store individual characters for concatenation
        for (const char of str) {
          alphabetChars.push(char.toLowerCase());
        }
      }
      // Everything else is considered special character
      else if (!/^[a-zA-Z0-9]+$/.test(str)) {
        result.special_characters.push(str);
      }
    }

    result.sum = numSum.toString();

    // Create concatenation string in reverse order with alternating caps
    if (alphabetChars.length > 0) {
      alphabetChars.reverse();
      let concatString = "";
      for (let i = 0; i < alphabetChars.length; i++) {
        if (i % 2 === 0) {
          concatString += alphabetChars[i].toUpperCase();
        } else {
          concatString += alphabetChars[i].toLowerCase();
        }
      }
      result.concat_string = concatString;
    }

    return result;
  } catch (error) {
    return {
      is_success: false,
      user_id: "john_doe_17091999",
      email: "john@xyz.com",
      roll_number: "ABCD123",
      error: "Processing failed",
    };
  }
}

// POST endpoint for /bfhl
app.post("/bfhl", async (c) => {
  try {
    const body = await c.req.json();

    // Validate input
    if (!body || !body.data || !Array.isArray(body.data)) {
      return c.json(
        {
          is_success: false,
          user_id: "john_doe_17091999",
          email: "john@xyz.com",
          roll_number: "ABCD123",
          error: "Invalid input. 'data' should be an array.",
        },
        400,
      );
    }

    const result = processData(body.data);
    return c.json(result, 200);
  } catch (error) {
    return c.json(
      {
        is_success: false,
        user_id: "john_doe_17091999",
        email: "john@xyz.com",
        roll_number: "ABCD123",
        error: "Internal server error",
      },
      500,
    );
  }
});

// Optional GET endpoint for testing
app.get("/bfhl", (c) => {
  return c.json({
    operation_code: 1,
  });
});

// Handle CORS
app.use("*", async (c, next) => {
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (c.req.method === "OPTIONS") {
    return c.text("", 204);
  }

  await next();
});

export const GET = handle(app);
export const POST = handle(app);

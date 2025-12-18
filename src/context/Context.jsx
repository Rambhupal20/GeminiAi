import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    // Function to create a typing effect
    const delayPara = (index, nextWord) => {
        setTimeout(function () {
            setResultData(prev => prev + nextWord);
        }, 75 * index)
    }

    const newChat = () =>{
        setLoading(false)
        setShowResult(false)

    }

    const onSent = async (prompt) => {
        setResultData("");
        setLoading(true);
        setShowResult(true);
        
        let response;
        
        try {
            // 1. Check if we are sending a new prompt or clicking a recent one
            if (prompt !== undefined) {
                response = await runChat(prompt);
                setRecentPrompt(prompt);
            } else {
                setPrevPrompts(prev => [...prev, input]);
                setRecentPrompt(input);
                response = await runChat(input);
            }

            // SAFETY CHECK: If response is empty/undefined, stop here
            if (!response) {
                setResultData("Error: No response from AI. Please check your API key.");
                setLoading(false);
                return;
            }

            // 2. Format the response (Bold text handling)
            // The API uses **text** for bold. We replace it with <b>text</b> tags.
            let responseArray = response.split("**");
            let newResponse = ""; 
            
            for(let i = 0; i < responseArray.length; i++) {
                if(i === 0 || i % 2 !== 1) {
                    newResponse += responseArray[i];
                }
                else {
                    newResponse += "<b>" + responseArray[i] + "</b>";
                }
            }

            // 3. Handle new lines
            // Replace single * with HTML break tag <br/>
            let newResponse2 = newResponse.split("*").join("<br/>");

            // 4. Display the result with typing effect
            let newResponseArray = newResponse2.split(" ");
            for(let i=0; i<newResponseArray.length; i++) {
                const nextWord = newResponseArray[i];
                delayPara(i, nextWord + " ");
            }

        } catch (error) {
            console.error("Error in onSent:", error);
            setResultData("Error: Something went wrong.");
        } finally {
            setLoading(false);
            setInput("");
        }
    }

    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newChat
    }

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider;
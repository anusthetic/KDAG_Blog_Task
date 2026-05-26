import React from "react";

function FilterBar({domain,setDomain,tag,setTag}){
    return(
        <>
            <select
                value={domain}
                onChange={(e)=>{
                    console.log(e.target.value);
                    setDomain(e.target.value)
                }}
                className="bg-black border border-white/20 text-white px-4 py-2 rounded-full outline-none focus:border-orange-500"

            >

                <option value="All">
                    All Domains
                </option>

                <option value="AI Infrastructure">
                    AI Infrastructure
                </option>

                <option value="Artificial Intelligence">
                    Artificial Intelligence
                </option>

                <option value="Automation Systems">
                    Automation Systems
                </option>

                <option value="Cloud Computing">
                    Cloud Computing
                </option>

                <option value="Computer Vision">
                    Computer Vision
                </option>

                <option value="Conversational AI">
                    Conversational AI
                </option>

                <option value="DevOps">
                    DevOps
                </option>

                <option value="Edge AI">
                    Edge AI
                </option>

                <option value="FinTech">
                    FinTech
                </option>

                <option value="Generative AI">
                    Generative AI
                </option>

                <option value="High Performance Computing">
                    High Performance Computing
                </option>

                <option value="Machine Learning">
                    Machine Learning
                </option>

                <option value="Multimodal AI">
                    Multimodal AI
                </option>

                <option value="Quantitative Finance">
                    Quantitative Finance
                </option>

            </select>

            <select
            value={tag}
            onChange={(e)=>{
                console.log(e.target.value);
                setTag(e.target.value)
            }}
            className="bg-black border border-white/20 text-white px-4 py-2 rounded-full outline-none focus:border-orange-500"

        >

            <option value="All">
                All Tags
            </option>

            <option value="AI">
                AI
            </option>

            <option value="AI Infrastructure">
                    AI Infrastructure
            </option>

            <option value="Artificial Pipeline">
                Artificial Pipeline
            </option>

            <option value="Automation">
                Automation
            </option>

            <option value="AI Safety">
                AI Safety
            </option>

            <option value="Back Testing">
                Back Testing
            </option>

            <option value="Cloud">
                Cloud
            </option>

            <option value="Computer Vision">
                Computer Vision
            </option>

            <option value="Cosmos Nemotron">
                Cosmos Nemotron
            </option>

            <option value="Data Science">
                Data Science
            </option>

            <option value="DCGM">
                DCGM
            </option>

            <option value="DevOps">
                DevOps
            </option>

            <option value="Dynamo">
                Dynamo
            </option>

            <option value="Embeddings">
                Embeddings
            </option>

            <option value="Edge AI">
                Edge AI
            </option>

            <option value="Finance">
                Finance
            </option>

            <option value="GPU Monitoring">
                GPU Monitoring
            </option>

            <option value="Guardrails">
                Guardrails
            </option>

            <option value="GPU Optimization">
                GPU Optimization
            </option>

            <option value="Generative AI">
                Generative AI
            </option>

            <option value="Gemma 4">
                Gemma 4
            </option>

            <option value="Kubernetes">
                Generative AI
            </option>

            <option value="LLM">
                LLM
            </option>

            <option value="ML">
                ML
            </option>

            <option value="Multimodal AI">
                Multimodal AI
            </option>

            <option value="Multi-Agent Systems">
                Multi-Agent Systems
            </option>

            <option value="Nvidia">
                Nvidia
            </option>

            <option value="Nemotron">
                Nemotron
            </option>

            <option value="Quantitative Trading">
                Quantitative Trading
            </option>

            <option value="RAG">
                RAG
            </option>

            <option value="Robotics">
                Robotics
            </option>

            <option value="RTX">
                RTX
            </option>

            <option value="Vector Database">
                Vector Database
            </option>

            <option value="Visual Language Modal">
                Visual Language Model
            </option>

        </select>
        </>
    );
}

export default FilterBar;
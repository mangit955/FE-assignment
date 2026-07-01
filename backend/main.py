from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


class Node(BaseModel):
    id: str


class Edge(BaseModel):
    source: str
    target: str


class PipelinePayload(BaseModel):
    nodes: list[Node] = Field(default_factory=list)
    edges: list[Edge] = Field(default_factory=list)


def is_directed_acyclic_graph(nodes: list[Node], edges: list[Edge]) -> bool:
    node_ids = {node.id for node in nodes}
    node_ids.update(edge.source for edge in edges)
    node_ids.update(edge.target for edge in edges)
    adjacency = {node_id: [] for node_id in node_ids}

    for edge in edges:
        adjacency[edge.source].append(edge.target)

    visiting = set()
    visited = set()

    def has_cycle(node_id: str) -> bool:
        if node_id in visiting:
            return True
        if node_id in visited:
            return False

        visiting.add(node_id)
        for neighbor in adjacency.get(node_id, []):
            if has_cycle(neighbor):
                return True
        visiting.remove(node_id)
        visited.add(node_id)
        return False

    for node_id in adjacency:
        if node_id not in visited and has_cycle(node_id):
            return False
    return True


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelinePayload) -> dict[str, int | bool]:
    return {
        'num_nodes': len(pipeline.nodes),
        'num_edges': len(pipeline.edges),
        'is_dag': is_directed_acyclic_graph(pipeline.nodes, pipeline.edges),
    }

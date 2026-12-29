"use client"

import { Listbox, createListCollection } from "@chakra-ui/react"

export const ListboxGrouped = () => {
  return (
    <Listbox.Root collection={collection} width="320px">
      <Listbox.Label>Select media</Listbox.Label>
      <Listbox.Content>
        <Listbox.List divideY="1px">
          {collection.group().map(([category, items]) => (
            <Listbox.ItemGroup key={category}>
              <Listbox.ItemGroupLabel>{category}</Listbox.ItemGroupLabel>
              {items.map((item) => (
                <Listbox.Item item={item} key={item.value}>
                  <Listbox.ItemText>{item.label}</Listbox.ItemText>
                  <Listbox.ItemIndicator />
                </Listbox.Item>
              ))}
            </Listbox.ItemGroup>
          ))}
        </Listbox.List>
      </Listbox.Content>
    </Listbox.Root>
  )
}

const collection = createListCollection({
  items: [
    { label: "Naruto", value: "naruto", category: "Anime" },
    { label: "One Piece", value: "one-piece", category: "Anime" },
    { label: "Dragon Ball", value: "dragon-ball", category: "Anime" },
    {
      label: "The Shawshank Redemption",
      value: "the-shawshank-redemption",
      category: "Movies",
    },
    { label: "The Godfather", value: "the-godfather", category: "Movies" },
    { label: "The Dark Knight", value: "the-dark-knight", category: "Movies" },
  ],
  groupBy: (item) => item.category,
})

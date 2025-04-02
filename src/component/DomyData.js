{/* <div className='flex'>
<input type="text" className='h-[36px]' placeholder='0'/>
<Select
    value={selectedCountry} // Controls selected option
    options={countries} // Dropdown options
    onChange={setSelectedCountry} // Updates selected option
    formatOptionLabel={(country) => (
        <div className="flex items-center h-[26px]">
            <img src={country.img} alt={country.label} className="h-4 mr-2" />
            <span className='text-[#555D68]'>{country.label}</span>
        </div>
    )}
    styles={{
        control: (base) => ({
            ...base,
            width: "70px",
            minHeight:  "35px",
            border: "none",
            boxShadow: "none",
            fontSize: ".7rem",
            "&:hover": { borderColor: "#888" },
            backgroundColor: "white",
        }),
        dropdownIndicator: (base) => ({
            ...base,
            display: "none", // Removes the dropdown arrow
        }),

        menu: (base) => ({
            ...base,
            width: "150px",
            fontSize: ".7rem",
            backgroundColor: "transparent",  // Ensure dropdown background is white
            border: "none",  //Add a light border
            boxShadow: "none",  // Remove default shadow
          }),
          option: (base, { isFocused }) => ({
            ...base,
            backgroundColor: isFocused ? "#f3f3f3" : "transparent",
            color: "#555D68",  //Ensure text is visible
          }),
    }}
/>
</div>
</div> */}